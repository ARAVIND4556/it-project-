document.addEventListener('DOMContentLoaded', () => {
  setupNavbar();
  setupContactForm();
  setupLoginForm();
});

// Setup active link highlight and logout button toggle
function setupNavbar() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    // Check if link href matches current page name
    const href = link.getAttribute('href');
    if (currentPath.endsWith(href) || (currentPath === '/' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Check login state
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const loginBtn = document.getElementById('nav-login-btn') || document.querySelector('.btn-login');
  
  if (loginBtn) {
    if (isLoggedIn) {
      loginBtn.textContent = 'Logout';
      loginBtn.classList.add('logged-in');
      loginBtn.setAttribute('href', '#');
      loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        window.location.href = 'index.html';
      });
    }
  }
}

// Contact form handling with validation and database log
function setupContactForm() {
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  
  if (!contactForm) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Reset status
    formStatus.style.display = 'none';
    formStatus.className = 'form-alert';
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields.', 'error');
      return;
    }

    showStatus('Submitting inquiry to database...', 'success');
    
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });
      
      const data = await response.json();
      
      if (data.success) {
        showStatus(data.message || 'Inquiry successfully saved in database!', 'success');
        contactForm.reset();
      } else {
        throw new Error(data.message || 'Failed database save');
      }
    } catch (err) {
      console.warn('API database endpoint offline. Simulating local fallback save...', err);
      // Fallback response
      setTimeout(() => {
        showStatus(`[Fallback Mode] Thank you, ${name}! Your inquiry has been processed locally. (Error connecting to SQL Server)`, 'success');
        contactForm.reset();
      }, 1000);
    }
  });

  function showStatus(msg, type) {
    formStatus.textContent = msg;
    formStatus.className = `form-alert ${type}`;
    formStatus.style.display = 'block';
  }
}

// Login form authentication routing
function setupLoginForm() {
  const loginForm = document.getElementById('login-form');
  const alertBox = document.getElementById('login-alert');

  if (!loginForm) return;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset status
    alertBox.style.display = 'none';
    alertBox.className = 'form-alert';

    const role = document.getElementById('role').value;
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
      showAlert('Username and password are required.', 'error');
      return;
    }

    showAlert('Connecting to server...', 'success');

    // Prepare payload
    const payload = { username, password, role };
    
    try {
      let response;
      let data;
      let apiSuccess = false;

      // Smart API resolver: Try hitting Node.js or Python backend endpoint
      try {
        response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        
        if (response.ok || response.status === 401 || response.status === 400) {
          data = await response.json();
          apiSuccess = true;
        }
      } catch (err) {
        console.warn('API endpoint unavailable. Falling back to local PHP script...', err);
      }

      // Fallback: If REST API failed to connect, attempt PHP execution
      if (!apiSuccess) {
        const phpPath = window.location.pathname.includes('/public/') ? '../login.php' : './login.php';
        
        response = await fetch(phpPath, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        data = await response.json();
      }

      // Handle Authentication Output
      if (data && data.success) {
        showAlert(data.message || 'Login successful!', 'success');
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        localStorage.setItem('userRole', data.role || role);
        
        setTimeout(() => {
          window.location.href = data.redirect || 'classroom.html';
        }, 1000);
      } else {
        showAlert(data ? data.message : 'Invalid credentials.', 'error');
      }

    } catch (error) {
      console.error('Authentication Error:', error);
      
      // Fallback validation if both server configurations are offline
      const isValidStudent = role === 'student' && username === 'student' && password === 'student123';
      const isValidStaff = role === 'staff' && username === 'staff' && password === 'staff123';

      if (isValidStudent || isValidStaff) {
        showAlert(`Demo ${role} Login successful (offline fallback)! Redirecting...`, 'success');
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
        localStorage.setItem('userRole', role);
        setTimeout(() => {
          window.location.href = 'classroom.html';
        }, 1000);
      } else {
        showAlert('Authentication Failed: Incorrect username, password, or role selection.', 'error');
      }
    }
  });

  function showAlert(msg, type) {
    alertBox.textContent = msg;
    alertBox.className = `form-alert ${type}`;
    alertBox.style.display = 'block';
  }
}
