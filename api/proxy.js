export default async function handler(req, res) {
  const path = req.url.replace(/^\/api\/proxy/, '');
  const targetUrl = `https://fapi.binance.com${path}`;

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Accept': 'application/json'
  };
  if (req.headers['x-mbx-apikey']) {
    headers['X-MBX-APIKEY'] = req.headers['x-mbx-apikey'];
  }

  try {
    const response = await fetch(targetUrl, { method: req.method, headers });
    const data = await response.text();
    res.status(response.status).setHeader('Content-Type', 'application/json').send(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
