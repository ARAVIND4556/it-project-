import os
import sys
import json
import subprocess
import tempfile
from http.server import BaseHTTPRequestHandler, HTTPServer
import urllib.parse

PORT = 8000
PUBLIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public')

# Simple MIME types dictionary
MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.json': 'application/json',
}

class TechConstitutionRequestHandler(BaseHTTPRequestHandler):

    def send_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_cors_headers()
        self.end_headers()

    def handle_db_query(self, query, params=(), is_write=False):
        import sqlite3
        db_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'database.db')
        conn = sqlite3.connect(db_path)
        if not is_write:
            conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute(query, params)
        if is_write:
            conn.commit()
            result = cursor.lastrowid
        else:
            result = cursor.fetchall()
        conn.close()
        return result

    def handle_get_courses(self):
        try:
            rows = self.handle_db_query("SELECT title, category, tag, duration, description, progress FROM courses")
            courses = [dict(row) for row in rows]
            response_body = json.dumps(courses).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(response_body)))
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(response_body)
        except Exception as e:
            self.send_response(500)
            self.send_header('Content-Type', 'application/json')
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(json.dumps({'error': str(e)}).encode('utf-8'))

    def handle_get_members(self):
        try:
            rows = self.handle_db_query("SELECT name, role, title, avatar, specialty, description FROM members")
            members = [dict(row) for row in rows]
            response_body = json.dumps(members).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(response_body)))
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(response_body)
        except Exception as e:
            self.send_response(500)
            self.send_header('Content-Type', 'application/json')
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(json.dumps({'error': str(e)}).encode('utf-8'))

    def do_GET(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path

        # SQLite API routes
        if path == '/api/courses':
            self.handle_get_courses()
            return
        elif path == '/api/members':
            self.handle_get_members()
            return

        # URL routing fallbacks
        if path == '/' or path == '':
            filepath = os.path.join(PUBLIC_DIR, 'index.html')
        else:
            filepath = os.path.join(PUBLIC_DIR, path.lstrip('/'))

        if os.path.isdir(filepath):
            filepath = os.path.join(filepath, 'index.html')

        if not os.path.exists(filepath):
            if os.path.exists(filepath + '.html'):
                filepath = filepath + '.html'
            else:
                filepath = os.path.join(PUBLIC_DIR, 'index.html')

        try:
            with open(filepath, 'rb') as f:
                content = f.read()
            
            _, ext = os.path.splitext(filepath)
            mime_type = MIME_TYPES.get(ext.lower(), 'application/octet-stream')

            self.send_response(200)
            self.send_header('Content-Type', mime_type)
            self.send_header('Content-Length', str(len(content)))
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(content)
        except Exception as e:
            self.send_error(404, f"File Not Found: {self.path}")

    def do_POST(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path

        # Read request body
        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length)

        # Parse JSON
        try:
            data = json.loads(post_data.decode('utf-8')) if post_data else {}
        except json.JSONDecodeError:
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({'error': 'Invalid JSON data'}).encode('utf-8'))
            return

        # Route API requests
        if path == '/api/login':
            username = data.get('username')
            password = data.get('password')
            role = data.get('role', 'student')

            if not username or not password:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.send_cors_headers()
                self.end_headers()
                self.wfile.write(json.dumps({'success': False, 'message': 'Username and password are required'}).encode('utf-8'))
                return

            try:
                # Query RDBMS database table users
                rows = self.handle_db_query(
                    "SELECT role FROM users WHERE username = ? AND password = ?",
                    (username, password)
                )
                
                if rows:
                    db_role = rows[0]['role']
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.send_cors_headers()
                    self.end_headers()
                    self.wfile.write(json.dumps({
                        'success': True,
                        'message': f'Login verified as {db_role.capitalize()} (via SQLite RDBMS Database)!',
                        'role': db_role,
                        'redirect': '/classroom.html'
                    }).encode('utf-8'))
                else:
                    self.send_response(401)
                    self.send_header('Content-Type', 'application/json')
                    self.send_cors_headers()
                    self.end_headers()
                    self.wfile.write(json.dumps({
                        'success': False, 
                        'message': f'Invalid credentials. User record not found in RDBMS.'
                    }).encode('utf-8'))
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.send_cors_headers()
                self.end_headers()
                self.wfile.write(json.dumps({'success': False, 'message': f'Database Error: {str(e)}'}).encode('utf-8'))

        elif path == '/api/inquiries':
            name = data.get('name')
            email = data.get('email')
            subject = data.get('subject')
            message = data.get('message')

            if not name or not email or not subject or not message:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.send_cors_headers()
                self.end_headers()
                self.wfile.write(json.dumps({'success': False, 'message': 'All inquiry fields are required'}).encode('utf-8'))
                return

            try:
                # Write contact record into RDBMS table
                self.handle_db_query(
                    "INSERT INTO inquiries (name, email, subject, message) VALUES (?, ?, ?, ?)",
                    (name, email, subject, message),
                    is_write=True
                )
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_cors_headers()
                self.end_headers()
                self.wfile.write(json.dumps({
                    'success': True,
                    'message': 'Thank you! Your inquiry has been logged into our SQL Database.'
                }).encode('utf-8'))
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.send_cors_headers()
                self.end_headers()
                self.wfile.write(json.dumps({'success': False, 'message': f'SQL error saving inquiry: {str(e)}'}).encode('utf-8'))

        elif path == '/api/run-python':
            code = data.get('code')
            if not code:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.send_cors_headers()
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'No code provided'}).encode('utf-8'))
                return

            # Execute code safely via tempfile
            with tempfile.NamedTemporaryFile(suffix='.py', delete=False, mode='w', encoding='utf-8') as temp_file:
                temp_file.write(code)
                temp_filepath = temp_file.name

            try:
                # Run the Python interpreter on the temp file with a 5s timeout
                result = subprocess.run(
                    [sys.executable, temp_filepath],
                    capture_output=True,
                    text=True,
                    timeout=5.0
                )
                stdout = result.stdout
                stderr = result.stderr
                success = True
            except subprocess.TimeoutExpired:
                stdout = ""
                stderr = "Execution timed out (5 second limit)"
                success = False
            except Exception as e:
                stdout = ""
                stderr = str(e)
                success = False
            finally:
                # Clean up the temp file
                if os.path.exists(temp_filepath):
                    os.remove(temp_filepath)

            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(json.dumps({
                'success': success,
                'output': stdout,
                'error': stderr
            }).encode('utf-8'))

        else:
            self.send_response(404)
            self.end_headers()

def run_server():
    server_address = ('', PORT)
    httpd = HTTPServer(server_address, TechConstitutionRequestHandler)
    print(f"Python Server running on http://localhost:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping Python Server.")
        httpd.server_close()

if __name__ == '__main__':
    run_server()
