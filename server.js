const express = require('express');
const path = require('path');
const { exec } = require('child_process');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Mock login API
app.post('/api/login', (req, res) => {
  let { username, password, role } = req.body;
  role = role || 'student';

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password are required' });
  }

  let isValid = false;
  if (role === 'student' && username === 'student' && password === 'student123') {
    isValid = true;
  } else if (role === 'staff' && username === 'staff' && password === 'staff123') {
    isValid = true;
  } else if (username === 'admin' && password === 'admin123') {
    isValid = true;
    role = 'staff';
  }

  if (isValid) {
    return res.json({ 
      success: true, 
      message: `Login successful as ${role}!`, 
      role: role,
      redirect: '/classroom.html' 
    });
  }

  return res.status(401).json({ success: false, message: `Invalid ${role} credentials` });
});

// Run Python code sandbox API
app.post('/api/run-python', (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ error: 'No code provided' });
  }

  // Create a temporary python file
  const tempDir = path.join(__dirname, 'temp');
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir);
  }

  const filename = `sandbox_${Date.now()}.py`;
  const filepath = path.join(tempDir, filename);

  // Write code to temporary file
  fs.writeFile(filepath, code, (err) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to write temporary python file' });
    }

    // Run python script with a 5 second timeout
    const command = `python "${filepath}"`;
    exec(command, { timeout: 5000 }, (error, stdout, stderr) => {
      // Clean up temp file
      fs.unlink(filepath, (unlinkErr) => {
        if (unlinkErr) console.error('Error deleting temp file:', unlinkErr);
      });

      if (error && error.killed) {
        return res.json({
          success: false,
          output: '',
          error: 'Execution timed out (5 second limit)'
        });
      }

      res.json({
        success: true,
        output: stdout,
        error: stderr || (error ? error.message : '')
      });
    });
  });
});

// Route for homepage (fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Node.js Server running on http://localhost:${PORT}`);
});
