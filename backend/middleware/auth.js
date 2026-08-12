const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      
      if (mongoose.connection.readyState === 1 && !decoded.id.startsWith('mem_')) {
        req.user = await User.findById(decoded.id).select('-password');
      } else {
        req.user = { id: decoded.id, name: 'Authenticated User' };
      }
      
      if (!req.user) {
        return res.status(401).json({ message: 'User session expired or not found' });
      }

      return next();
    } catch (error) {
      console.error('JWT Verification error:', error.message);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };
