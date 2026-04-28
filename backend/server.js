const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { getDashboardStats, getPiracyLogs, getAssets, addAsset, simulateScraping } = require('./database');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Setup Multer for mock file uploads (storing in memory for demo)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// --- ROUTES ---

// 1. Auth (Mock)
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin') {
    res.json({ token: 'mock-jwt-token-12345', user: { username: 'admin', role: 'Admin' } });
  } else {
    res.status(401).json({ error: 'Invalid credentials. Use admin/admin' });
  }
});

// 2. Dashboard Stats
app.get('/api/dashboard/stats', (req, res) => {
  const stats = getDashboardStats();
  res.json(stats);
});

// 3. Monitoring / Piracy Logs
app.get('/api/monitoring/logs', (req, res) => {
  const logs = getPiracyLogs();
  res.json(logs);
});

// Simulate the scraping engine finding a new piracy instance
app.post('/api/monitoring/simulate-scrape', (req, res) => {
  const newLog = simulateScraping();
  if (newLog) {
    res.json({ message: 'New piracy detected!', log: newLog });
  } else {
    res.status(400).json({ error: 'No assets available to pirate.' });
  }
});

// 4. Assets / Upload
app.get('/api/assets', (req, res) => {
  const assets = getAssets();
  res.json(assets);
});

// Mock upload endpoint with delay to simulate AI processing
app.post('/api/assets/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const { originalname, mimetype } = req.file;
  const type = mimetype.startsWith('video') ? 'video' : 'image';

  // Simulate processing time (fingerprinting)
  setTimeout(() => {
    const newAsset = addAsset({ filename: originalname, type });
    res.json({ message: 'Asset uploaded and fingerprinted successfully', asset: newAsset });
  }, 2000); // 2 second mock delay
});

app.listen(port, () => {
  console.log(`SportsShield AI Backend running on http://localhost:${port}`);
});
