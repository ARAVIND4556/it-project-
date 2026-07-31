import sqlite3
import os

DB_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'database.db')

def initialize_database():
    print(f"Initializing SQLite database at: {DB_FILE}")
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    # 1. Create Users Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL
    )
    ''')

    # 2. Create Courses Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        tag TEXT NOT NULL,
        duration TEXT NOT NULL,
        description TEXT NOT NULL,
        progress INTEGER NOT NULL
    )
    ''')

    # 3. Create Members Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        role TEXT NOT NULL,
        title TEXT NOT NULL,
        avatar TEXT NOT NULL,
        specialty TEXT NOT NULL,
        description TEXT NOT NULL
    )
    ''')

    # 4. Create Inquiries Table (Contact Form submissions)
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')

    # Clear existing data to avoid constraint errors during re-runs
    cursor.execute("DELETE FROM users")
    cursor.execute("DELETE FROM courses")
    cursor.execute("DELETE FROM members")

    # Seed Users
    users_data = [
        ('student', 'student123', 'student'),
        ('staff', 'staff123', 'staff'),
        ('admin', 'admin123', 'staff')
    ]
    cursor.executemany("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", users_data)

    # Seed Courses
    courses_data = [
        ('Python Logic Foundations', 'foundational', 'Python', '4 Weeks', 
         'Learn structural programming logic, function declarations, mathematical scopes, and clean Python principles. Perfect for starting coding.', 100),
        ('Responsive Web Layouts', 'foundational', 'Frontend', '6 Weeks', 
         'Build stunning semantic templates with modern CSS design systems, layout configurations, and responsive JavaScript DOM triggers.', 85),
        ('SQL Database Design', 'foundational', 'Databases', '5 Weeks', 
         'Design efficient schema systems, manage tables, write complex subqueries, and ensure database security parameters.', 70),
        ('NodeJS REST APIs', 'advanced', 'NodeJS', '8 Weeks', 
         'Program high-speed asynchronous Express servers. Learn routing controllers, API integration, JSON processing, and web sockets.', 90),
        ('PHP Server Architectures', 'advanced', 'PHP', '6 Weeks', 
         'Integrate traditional backends, coordinate user session permissions, manage form validation states, and implement security tokens.', 75)
    ]
    cursor.executemany("INSERT INTO courses (title, category, tag, duration, description, progress) VALUES (?, ?, ?, ?, ?, ?)", courses_data)

    # Seed Members
    members_data = [
        ('Dr. Ada Lovelace', 'faculty', 'Founder / Director', '👩‍🏫', 'Python Scripting & Logic', 
         'Coordinates foundational logic patterns and curriculum definitions.'),
        ('Prof. Alan Turing', 'faculty', 'Chief Architect', '👨‍💻', 'Node.js & Algorithms', 
         'Architect of high-speed servers, database indices, and memory states.'),
        ('Grace Hopper', 'faculty', 'Lead Web Instructor', '👩‍💻', 'PHP & DB Integrity', 
         'Manages compiler modules, database configurations, and PHP backends.'),
        ('Alice Chen', 'students', 'Student Leader', '🧑‍🎓', 'HTML, CSS & JavaScript', 
         'Lead assistant coordinating frontend UI design and client layouts.'),
        ('Bob Patel', 'students', 'Student Representative', '👨‍🎓', 'Backend APIs & Security', 
         'Supports laboratory sandbox queries and background script runs.')
    ]
    cursor.executemany("INSERT INTO members (name, role, title, avatar, specialty, description) VALUES (?, ?, ?, ?, ?, ?)", members_data)

    conn.commit()
    conn.close()
    print("Database initialization completed successfully.")

if __name__ == '__main__':
    initialize_database()
