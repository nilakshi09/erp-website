const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const GOOGLE_CERTS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
const CACHE_MS = 60 * 60 * 1000;

let cache = { keys: [], fetchedAt: 0 };

async function getGoogleKey(kid) {
  let jwk = cache.keys.find((k) => k.kid === kid);
  if (!jwk || Date.now() - cache.fetchedAt > CACHE_MS) {
    const response = await fetch(GOOGLE_CERTS_URL);
    if (!response.ok) throw new Error(`Could not load Google keys (${response.status})`);
    const { keys } = await response.json();
    cache = { keys, fetchedAt: Date.now() };
    jwk = keys.find((k) => k.kid === kid);
  }
  if (!jwk) throw new Error('Unknown Google signing key');
  return crypto.createPublicKey({ key: jwk, format: 'jwk' });
}

// Checks signature, expiry, issuer and that the token was issued for our own client ID.
async function verifyGoogleToken(credential, clientId) {
  const decoded = jwt.decode(credential, { complete: true });
  if (!decoded?.header?.kid) throw new Error('Malformed Google token');

  const key = await getGoogleKey(decoded.header.kid);
  return jwt.verify(credential, key, {
    algorithms: ['RS256'],
    audience: clientId,
    issuer: ['https://accounts.google.com', 'accounts.google.com'],
  });
}

module.exports = verifyGoogleToken;
