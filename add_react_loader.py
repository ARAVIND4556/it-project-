import os
import re

PUBLIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public')

REACT_ROOT = '  <!-- React.js Loading Screen Container -->\n  <div id="react-loader-root"></div>\n'
REACT_SCRIPTS = """  <!-- React.js Loader CDN Dependency and Component Script -->
  <script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
  <script src="js/react-loader.js"></script>
"""

def update_html_files():
    print(f"Updating HTML files in directory: {PUBLIC_DIR}")
    for filename in os.listdir(PUBLIC_DIR):
        if not filename.endswith('.html'):
            continue
        
        filepath = os.path.join(PUBLIC_DIR, filename)
        print(f"Checking: {filename}")
        
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
            
        if 'react-loader-root' in content:
            print(f"  -> Already updated, skipping.")
            continue
            
        # 1. Insert React root div right after <body>
        # Using regex to account for any class or style attributes inside body tag
        body_match = re.search(r'(<body[^>]*>)', content, re.IGNORECASE)
        if not body_match:
            print(f"  -> ERROR: No <body> tag found in {filename}!")
            continue
            
        body_tag = body_match.group(1)
        content = content.replace(body_tag, f"{body_tag}\n{REACT_ROOT}")
        
        # 2. Insert React script links right before </body>
        if '</body>' not in content:
            print(f"  -> ERROR: No </body> tag found in {filename}!")
            continue
            
        content = content.replace('</body>', f"{REACT_SCRIPTS}</body>")
        
        # Write back updated content
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
            
        print(f"  -> Successfully updated loader elements.")

if __name__ == '__main__':
    update_html_files()
