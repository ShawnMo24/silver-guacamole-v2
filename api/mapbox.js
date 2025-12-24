module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const mapboxToken = process.env.MAPBOX_MRSG;

  if (!mapboxToken) {
    return res.status(500).json({
      error: 'MapBox token not configured',
      message: 'Please add MAPBOX_MRSG environment variable'
    });
  }

  // Only allow public tokens (pk.) - reject secret keys for security
  if (mapboxToken.startsWith('sk.')) {
    return res.status(403).json({
      error: 'Cannot expose secret MapBox keys'
    });
  }

  res.json({ token: mapboxToken });
};
