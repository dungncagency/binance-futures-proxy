export default async function handler(req, res) {
  const url = new URL(req.url, `https://${req.headers.host}`);
  const targetPath = url.searchParams.get('path') || '';
  url.searchParams.delete('path');

  const queryString = url.searchParams.toString();
  const targetHost = targetPath.startsWith('/fapi')
    ? 'https://fapi.binance.com'
    : 'https://api.binance.com';

  const targetUrl = `${targetHost}${targetPath}${queryString ? '?' + queryString : ''}`;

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
