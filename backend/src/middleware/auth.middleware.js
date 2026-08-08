import jwt from 'jsonwebtoken';

const jwtSecret = process.env.JWT_SECRET || 'change_this_secret_jwt_key_12345';

// Verify JWT token middleware
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. No token provided.',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token.',
    });
  }
};

// Require Admin role middleware
export const requireAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    const isPermanentAdmin =
      req.user &&
      req.user.email &&
      req.user.email.toLowerCase() === 'kheelomahi1234@gmail.com';

    if (req.user && (req.user.role === 'admin' || isPermanentAdmin)) {
      next();
    } else {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Administrator privileges required.',
      });
    }
  });
};
