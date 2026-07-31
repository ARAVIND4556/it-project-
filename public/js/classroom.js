// Lesson data repository
const lessons = {
  'python-basics': {
    title: 'Module 1: Simple Logic & Print Output',
    body: `
      <p>Welcome to your first lesson in the IT Tech Constitution! The cornerstone of software development is logic and clarity. We begin with <strong>Python</strong>, which is widely celebrated for its clean, human-readable syntax.</p>
      <br>
      <p>Key concepts introduced in this lesson:</p>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.3rem;">
        <li><strong>Variables:</strong> Placeholders to store information, such as strings or numbers.</li>
        <li><strong>print() function:</strong> Sends data output to the console so we can see execution results.</li>
        <li><strong>Calculations:</strong> Standard math operators (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>) following typical algebraic order of operations.</li>
      </ul>
      <br>
      <p><em>Exercise: Examine the default code in the editor, click "Run Code" to view output, and then try modifying the variable values to test your changes.</em></p>
    `,
    code: `# IT Tech Constitution - Module 1: Python Basics
# Let's declare our first variables
institution_name = "IT Tech Constitution Academy"
founding_year = 2026

print("Welcome to the " + institution_name + "!")
print(f"Established in the year: {founding_year}")

# Let's perform a mathematical evaluation
simple_calculation = (15 + 25) * 2
print(f"Result of calculation: {simple_calculation}")
`
  },
  'python-controls': {
    title: 'Module 2: Flow Control and Conditions',
    body: `
      <p>A static script performs calculations, but an interactive app makes decisions. Control flow is how our software guides execution based on dynamic conditions.</p>
      <br>
      <p>Key concepts introduced in this lesson:</p>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.3rem;">
        <li><strong>If Statements:</strong> Evaluates boolean rules (<code>True</code> or <code>False</code>). If matching, executes a blocked indent of code.</li>
        <li><strong>For Loops:</strong> Iterates through collections (lists, ranges, arrays) to repeat operations without manual copying.</li>
        <li><strong>Indentation:</strong> Python uses spacing to define code blocks instead of curly braces.</li>
      </ul>
      <br>
      <p><em>Exercise: Add another principle to the list inside the code editor and run it to watch the loops update automatically.</em></p>
    `,
    code: `# IT Tech Constitution - Module 2: Flow Control
# Define simple rules of our system
is_admin = True
completed_modules = 3

# Checking conditions
if is_admin:
    print("Status: Administrator access granted.")
    if completed_modules >= 3:
        print("Access level: Advanced Developer.")
    else:
        print("Access level: Junior Administrator.")
else:
    print("Status: Guest user.")

# A simple loop in action
print("\\nIterating through IT principles:")
principles = ["Readability", "Modularity", "Security"]
for index, principle in enumerate(principles, 1):
    print(f"Rule {index}: {principle}")
`
  },
  'frontend-dom': {
    title: 'Module 3: Web Interfaces (HTML, CSS, JS)',
    body: `
      <p>The visual framework of our IT Constitution site is created using <strong>HTML</strong> for page structure, <strong>CSS</strong> for styling, and <strong>JavaScript</strong> for interactivity.</p>
      <br>
      <p>Key concepts introduced in this lesson:</p>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.3rem;">
        <li><strong>HTML DOM:</strong> The Document Object Model acts as a nested tree representing buttons, text elements, and input fields.</li>
        <li><strong>CSS Design System:</strong> Uses HSL color standards, glassmorphic filters (<code>backdrop-filter</code>), and flexible layouts like Flexbox/CSS Grid.</li>
        <li><strong>JS Handlers:</strong> Code that triggers when actions occur (clicks, keystrokes, page loads).</li>
      </ul>
      <br>
      <p><em>Exercise: The Python code template on the right acts as a mock code generator, outputting html structural markup. Click Run to print it.</em></p>
    `,
    code: `# IT Tech Constitution - Module 3: Frontend Web Layout
# Generate mock HTML structural content

html_template = """
<div class="glass-panel card">
  <h3>Visual Interfaces</h3>
  <p>Standardized HTML structure overlayed with glassmorphic styles.</p>
  <button class="btn-primary" onclick="alert('Connected!')">Test Button</button>
</div>
"""

print("Generating client-side mock code block:")
print(html_template.strip())
`
  },
  'backend-node': {
    title: 'Module 4: Scalable Backends (Node.js)',
    body: `
      <p>As applications grow, we need background servers to store databases, handle logins, and manage files. <strong>Node.js</strong> is a highly fast, event-driven JavaScript environment that runs outside the web browser.</p>
      <br>
      <p>Key concepts introduced in this lesson:</p>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.3rem;">
        <li><strong>Asynchronous runtime:</strong> Node.js handles thousands of requests simultaneously using a single-threaded event loop.</li>
        <li><strong>Express.js:</strong> A minimal web framework for routing URLs (e.g. mapping <code>/api/login</code> to a specific function).</li>
        <li><strong>JSON Parameters:</strong> A lightweight format to transfer login details or code snippets between frontend and backend.</li>
      </ul>
      <br>
      <p><em>Exercise: Run this simulated JSON endpoint responder on the right to examine how servers structure responses.</em></p>
    `,
    code: `# IT Tech Constitution - Module 4: NodeJS API Mock
# Simulating a Node Express JSON payload response
import json

response_body = {
    "status": "active",
    "endpoint": "/api/run-python",
    "supported_methods": ["POST", "OPTIONS"],
    "server_details": {
        "runtime": "NodeJS",
        "framework": "ExpressJS",
        "port": 3000
    },
    "rate_limit_remaining": 98
}

print("Node.js server response object simulated in python sandbox:")
print(json.dumps(response_body, indent=2))
`
  },
  'php-server': {
    title: 'Module 5: Server Systems & Databases (PHP)',
    body: `
      <p>Before Node.js became widespread, <strong>PHP</strong> was the default backend technology of the web, and it still runs a massive percentage of websites. It is template-based, simple to write, and fits naturally with databases like MySQL.</p>
      <br>
      <p>Key concepts introduced in this lesson:</p>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.3rem;">
        <li><strong>State Persistence:</strong> HTTP is stateless. PHP uses sessions (<code>$_SESSION</code>) and cookies to remember who is logged in.</li>
        <li><strong>Input Sanitization:</strong> Cleaning up user inputs to prevent vulnerabilities like SQL Injection or Cross-Site Scripting (XSS).</li>
        <li><strong>PHP Page flow:</strong> In PHP, code runs on the server, generates custom HTML dynamically, and sends it directly to the browser.</li>
      </ul>
      <br>
      <p><em>Exercise: Click run to see how a PHP script traces session information and database connection parameters in the background.</em></p>
    `,
    code: `# IT Tech Constitution - Module 5: PHP Sessions
# Python mock displaying PHP server session parameters and database logs

session_data = {
    "PHPSESSID": "57b8b2a1a09c4883bb17db62c95",
    "LOGGED_IN_USER": "admin",
    "DATABASE_STATUS": "CONNECTED (db_constitution_pool)",
    "ACTIVE_TRANSACTIONS": 0,
    "SQL_LOG": "SELECT id, username FROM users WHERE username = 'admin' LIMIT 1;"
}

print("Simulating server-side PHP $_SESSION array variables:")
print("-" * 65)
for key, val in session_data.items():
    print(f"$_SESSION['{key:<18}'] => {val}")
print("-" * 65)
`
  }
};

// Classroom page controller class
class ClassroomController {
  constructor() {
    this.currentModule = 'python-basics';
    this.editor = document.getElementById('code-editor');
    this.runButton = document.getElementById('run-btn');
    this.consoleOut = document.getElementById('console-output');
    this.lessonTitle = document.getElementById('lesson-title');
    this.lessonBody = document.getElementById('lesson-body');
    this.sidebarItems = document.querySelectorAll('.module-item');

    this.init();
  }

  init() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');

    // Dynamically inject Staff portal modules and features
    if (isLoggedIn && userRole === 'staff') {
      lessons['staff-panel'] = {
        title: 'Staff Administration & Code Review Console',
        body: `
          <p>Welcome, Instructor! The <strong>Staff Console</strong> allows you to verify code interpreter status and inspect environment values.</p>
          <br>
          <p>Key administrator tracing parameters:</p>
          <ul style="margin-left: 1.5rem; margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.3rem;">
            <li><strong>Path Tracing:</strong> Run code in Python to check directory locations and details.</li>
            <li><strong>Secure Sandboxing:</strong> Server execution limits are maintained under 5.0 seconds automatically.</li>
            <li><strong>Environment Integrity:</strong> Verify running versioning states.</li>
          </ul>
          <br>
          <p><em>Exercise: Run the default script on the right to examine server variables.</em></p>
        `,
        code: `# Staff Administration Console - System Variable Check
import sys
import os

print("IT Tech Constitution Server Monitor:")
print(f"Python Sandbox Version : {sys.version.split()[0]}")
print(f"Working Directory      : {os.getcwd()}")
print("Sandbox Constraints    : Timeouts set to 5.0 seconds")
print("System Status          : ONLINE and healthy")
`
      };

      // Add staff item to sidebar list
      const sidebarContainer = document.querySelector('.classroom-sidebar');
      if (sidebarContainer) {
        const staffItem = document.createElement('div');
        staffItem.className = 'module-item';
        staffItem.setAttribute('data-module', 'staff-panel');
        staffItem.innerHTML = `
          <h4>Admin Portal <span class="module-tag advanced" style="background: rgba(138, 43, 226, 0.15); color: #c084fc;">Staff</span></h4>
          <p>Privileged sandbox monitor</p>
        `;
        sidebarContainer.appendChild(staffItem);
      }

      // Add badge in sandbox header
      const headerTitle = document.querySelector('.sandbox-title');
      if (headerTitle) {
        headerTitle.innerHTML += ` <span class="module-tag advanced" style="margin-left: 0.5rem; background: rgba(138, 43, 226, 0.15); color: #c084fc;">Staff Access</span>`;
      }
    } else if (isLoggedIn && userRole === 'student') {
      // Add student badge in sandbox header
      const headerTitle = document.querySelector('.sandbox-title');
      if (headerTitle) {
        headerTitle.innerHTML += ` <span class="module-tag" style="margin-left: 0.5rem;">Student Access</span>`;
      }
    }

    // Sidebar delegation click listener
    const sidebar = document.querySelector('.classroom-sidebar');
    if (sidebar) {
      sidebar.addEventListener('click', (e) => {
        const item = e.target.closest('.module-item');
        if (item) {
          this.selectModule(item.getAttribute('data-module'));
        }
      });
    }

    // Add run button event listener
    if (this.runButton) {
      this.runButton.addEventListener('click', () => this.executeCode());
    }

    // Load initial module
    this.loadModule(this.currentModule);

    // Guest Mode notifier check
    if (!isLoggedIn) {
      const banner = document.createElement('div');
      banner.style.cssText = `
        background: rgba(245, 158, 11, 0.15);
        border: 1px solid var(--warning);
        color: #fbbf24;
        padding: 0.8rem 1.2rem;
        border-radius: 12px;
        margin-bottom: 1.5rem;
        font-size: 0.9rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      `;
      banner.innerHTML = `
        <span>⚠️ <strong>Guest Mode:</strong> You are playing anonymously. Log in using the authorized account to record achievements!</span>
        <a href="login.html" class="btn-primary" style="padding: 0.3rem 0.8rem; font-size: 0.75rem; box-shadow: none;">Log In</a>
      `;
      const container = document.querySelector('.classroom-content');
      if (container) {
        container.insertBefore(banner, container.firstChild);
      }
    }
  }

  selectModule(moduleId) {
    this.sidebarItems.forEach(item => {
      if (item.getAttribute('data-module') === moduleId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    this.currentModule = moduleId;
    this.loadModule(moduleId);
  }

  loadModule(moduleId) {
    const data = lessons[moduleId];
    if (!data) return;

    this.lessonTitle.textContent = data.title;
    this.lessonBody.innerHTML = data.body;
    this.editor.value = data.code;
    
    // Reset console output display
    this.consoleOut.textContent = "Console ready. Click 'Run Code' to execute.";
    this.consoleOut.className = 'console-output';
  }

  async executeCode() {
    const code = this.editor.value;
    if (!code.trim()) {
      this.consoleOut.textContent = "Error: Editor is empty. Write some Python code to run!";
      this.consoleOut.className = 'console-output error';
      return;
    }

    this.consoleOut.textContent = "Compiling and executing python in the background...";
    this.consoleOut.className = 'console-output';

    try {
      // Send code snippet to backend endpoint for execution
      const response = await fetch('/api/run-python', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        // Output compilation or standard error trace
        this.consoleOut.textContent = data.error;
        this.consoleOut.className = 'console-output error';
      } else {
        // Output print logs
        this.consoleOut.textContent = data.output || "Code completed execution (no output generated).";
        this.consoleOut.className = 'console-output success';
      }

    } catch (err) {
      console.error("Execution error:", err);
      // Give details about starting local server
      this.consoleOut.innerHTML = `❌ <strong>Execution Error:</strong> Could not connect to background backend.
<br><br>
This interactive Sandbox requires the background server. Please do one of the following:
1. Run the Python backend in your workspace:
   <code style="background: rgba(255,255,255,0.1); padding: 0.1rem 0.4rem; border-radius: 4px; font-family: monospace;">python server.py</code>
2. Launch Node.js dependencies and start:
   <code style="background: rgba(255,255,255,0.1); padding: 0.1rem 0.4rem; border-radius: 4px; font-family: monospace;">npm install && npm start</code>
3. Ensure you load the page via <a href="http://localhost:8000" style="color: var(--accent-blue); text-decoration: underline;">http://localhost:8000</a> (or port 3000) instead of double-clicking the raw HTML file.`;
      this.consoleOut.className = 'console-output error';
    }
  }
}

// Instantiate controller on script load
new ClassroomController();
