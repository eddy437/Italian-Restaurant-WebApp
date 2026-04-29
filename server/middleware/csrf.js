/**
 * CSRF protection middleware.
 * For state-changing requests (POST/PUT/PATCH/DELETE) that may use cookies,
 * we verify the Origin or Referer header matches the allowed client URL.
 * Requests that supply an Authorization: Bearer header are exempt, as CSRF
 * cannot forge custom headers.
 */
const csrfProtection = (req, res, next) => {
  // Safe methods don't need CSRF protection
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  // Requests authenticated via Authorization header are not vulnerable to CSRF
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    return next();
  }

  const origin = req.headers.origin || '';
  const referer = req.headers.referer || '';
  const allowedOrigin = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, '');

  const isOriginAllowed =
    origin === allowedOrigin ||
    referer.startsWith(allowedOrigin + '/') ||
    referer === allowedOrigin;

  if (!origin && !referer) {
    // No origin/referer header — allow server-to-server / curl requests in dev
    if (process.env.NODE_ENV !== 'production') {
      return next();
    }
    return res.status(403).json({ success: false, message: 'CSRF check failed: missing origin' });
  }

  if (!isOriginAllowed) {
    return res.status(403).json({ success: false, message: 'CSRF check failed: origin not allowed' });
  }

  next();
};

module.exports = csrfProtection;
