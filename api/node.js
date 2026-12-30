import crypto from 'crypto';

export default function handler(req, res) {
  const port = String(req.query.port || '');
  const token = String(req.headers['x-varnung-token'] || '');

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const portHash = crypto.createHash('sha256').update(port).digest('hex');

  if (tokenHash !== '75f9f635658b6c01f079b65c5261e2f907a0b60936d2d3a80d0b0d8643a9e8b8') {
    return res.status(403).json({ error: "INVALID_SIGNATURE" });
  }

  if (portHash === '51f182e276e60c0e324a6e39321b5c1f638767d0f6e27041c2c8e8c3386832c4') {
    return res.status(418).json({ message: "TOO_HIGH" });
  }

  if (portHash === 'a770b477174d3363d4f019d792820d366c9e5e2100f8e18e67e6d6c3a44a750f') {
    return res.status(200).json({
      status: "OK",
      key: `VARNUNG_${port}_${token}_SOMERTON`
    });
  }

  return res.status(404).json({ error: "CLOSED" });
}
