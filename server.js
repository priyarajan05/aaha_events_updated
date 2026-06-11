const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

// simple file-based user store (demo)
const USERS_DB = path.join(__dirname, 'data', 'users.json');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const JWT_SECRET = process.env.JWT_SECRET || 'change-me-in-production';
const JWT_EXPIRES_IN = '7d';

function readUsers() {
  try {
    const raw = fs.readFileSync(USERS_DB, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    return [];
  }
}

function writeUsers(users) {
  fs.writeFileSync(USERS_DB, JSON.stringify(users, null, 2));
}

function generateToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'Missing Authorization header' });
  const parts = auth.split(' ');
  if (parts.length !== 2) return res.status(401).json({ message: 'Invalid Authorization header' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "AAHA EVENTS Backend Running" });
});

app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  const users = readUsers();
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'Email already registered' });
  const hashed = bcrypt.hashSync(password, 10);
  const user = { id: uuidv4(), name: name || '', email, password: hashed, createdAt: new Date().toISOString() };
  users.push(user);
  writeUsers(users);
  const token = generateToken(user);
  res.json({ message: 'Registration successful', token, user: { id: user.id, email: user.email, name: user.name } });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  const users = readUsers();
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const ok = bcrypt.compareSync(password, user.password);
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
  const token = generateToken(user);
  res.json({ message: 'Login successful', token, user: { id: user.id, email: user.email, name: user.name } });
});

app.get('/api/me', authMiddleware, (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ id: user.id, email: user.email, name: user.name });
});

app.post('/api/forgot', (req, res) => {
  const { email } = req.body;
  // For demo: just respond with a token (in production, email link)
  const users = readUsers();
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: 'Email not found' });
  const resetToken = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });
  // In production send email. Here return token for demo.
  res.json({ message: 'Password reset token (demo)', resetToken });
});

app.get('/api/protected/bookings', authMiddleware, (req, res) => {
  // demo bookings
  res.json({ bookings: [], upcoming: [] });
});

// Serve client build if available (development or production)
const buildPath = path.join(__dirname, "build");
if (fs.existsSync(buildPath)) {
  app.use(express.static(buildPath));

  app.get("*", (req, res) => {
    res.sendFile(path.join(buildPath, "index.html"));
  });
} else {
  // helpful root message when build is missing
  app.get("/", (req, res) => {
    res.send("API running. No client build found. Run `npm run build` to create it.");
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});