const { v4: uuidv4 } = require('uuid');

// Mock data structures
const database = {
  users: [
    {
      id: 'user-1',
      username: 'admin',
      password: 'password123', // Mock password (in real app, hash this)
      role: 'Admin'
    }
  ],
  assets: [
    {
      id: uuidv4(),
      filename: 'champions_league_final.mp4',
      type: 'video',
      uploadDate: new Date(Date.now() - 86400000 * 2).toISOString(),
      fingerprint: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    },
    {
      id: uuidv4(),
      filename: 'leBron_dunk_highlights.jpg',
      type: 'image',
      uploadDate: new Date(Date.now() - 86400000).toISOString(),
      fingerprint: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3'
    }
  ],
  piracyLogs: [
    {
      id: uuidv4(),
      assetId: 'asset-1',
      platform: 'Twitter',
      url: 'https://twitter.com/fake_sports_stream/status/123456',
      timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
      similarityScore: 98.5,
      riskLevel: 'High',
      status: 'Detected'
    },
    {
      id: uuidv4(),
      assetId: 'asset-2',
      platform: 'Telegram',
      url: 'https://t.me/free_sports_hd/992',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      similarityScore: 85.2,
      riskLevel: 'Medium',
      status: 'Detected'
    },
    {
      id: uuidv4(),
      assetId: 'asset-1',
      platform: 'YouTube',
      url: 'https://youtube.com/watch?v=illegal_stream',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      similarityScore: 99.9,
      riskLevel: 'High',
      status: 'Takedown Sent'
    }
  ]
};

// Functions to interact with the mock database
const getDashboardStats = () => {
  return {
    totalAssets: database.assets.length,
    totalPiracyDetected: database.piracyLogs.length,
    highRiskCases: database.piracyLogs.filter(log => log.riskLevel === 'High').length,
    platformBreakdown: database.piracyLogs.reduce((acc, log) => {
      acc[log.platform] = (acc[log.platform] || 0) + 1;
      return acc;
    }, {})
  };
};

const getPiracyLogs = () => {
  return database.piracyLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

const getAssets = () => {
  return database.assets.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
};

const addAsset = (asset) => {
  const newAsset = {
    id: uuidv4(),
    ...asset,
    uploadDate: new Date().toISOString(),
    // Mock fingerprint generation (random hash)
    fingerprint: uuidv4().replace(/-/g, '') + uuidv4().replace(/-/g, '')
  };
  database.assets.push(newAsset);
  return newAsset;
};

const simulateScraping = () => {
  const platforms = ['Twitter', 'YouTube', 'Telegram', 'Reddit', 'TikTok'];
  const riskLevels = ['Low', 'Medium', 'High'];
  
  if (database.assets.length === 0) return null;
  
  // Pick a random asset to "find" being pirated
  const randomAsset = database.assets[Math.floor(Math.random() * database.assets.length)];
  const randomPlatform = platforms[Math.floor(Math.random() * platforms.length)];
  const randomRisk = riskLevels[Math.floor(Math.random() * riskLevels.length)];
  const similarityScore = (Math.random() * 20 + 80).toFixed(1); // 80-100%

  const newLog = {
    id: uuidv4(),
    assetId: randomAsset.id,
    platform: randomPlatform,
    url: `https://${randomPlatform.toLowerCase()}.com/mock_illegal_post_${Math.floor(Math.random() * 10000)}`,
    timestamp: new Date().toISOString(),
    similarityScore: parseFloat(similarityScore),
    riskLevel: randomRisk,
    status: 'Detected'
  };

  database.piracyLogs.push(newLog);
  return newLog;
};

module.exports = {
  database,
  getDashboardStats,
  getPiracyLogs,
  getAssets,
  addAsset,
  simulateScraping
};
