const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// In-memory fallback user database if Mongo Atlas network is unreachable
const inMemoryUsers = [];

// Helper to generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id: id.toString() }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '7d',
  });
};

// Check if Mongo is connected
const isMongoConnected = () => mongoose.connection.readyState === 1;

// @route   POST /api/auth/signup
// @desc    Register a new user (Name, Username, Mail ID, Password)
// @access  Public
router.post('/signup', async (req, res) => {
  try {
    const { name, username, email, password } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: 'Please provide Name, Username, Mail ID, and Password.' });
    }

    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (isMongoConnected()) {
      // Check existing username in Atlas
      const existingUsername = await User.findOne({ username: cleanUsername });
      if (existingUsername) {
        return res.status(400).json({ message: 'Username is already taken. Please choose another.' });
      }

      // Check existing email in Atlas
      const existingEmail = await User.findOne({ email: cleanEmail });
      if (existingEmail) {
        return res.status(400).json({ message: 'Mail ID is already registered.' });
      }

      // Create user in MongoDB Atlas
      const user = await User.create({
        name: name.trim(),
        username: cleanUsername,
        email: cleanEmail,
        password: hashedPassword,
      });

      const token = generateToken(user._id);

      return res.status(201).json({
        message: 'Account created successfully in MongoDB Atlas!',
        token,
        user: {
          id: user._id,
          name: user.name,
          username: user.username,
          email: user.email,
        },
      });
    } else {
      // Fallback in-memory database
      const existingUsername = inMemoryUsers.find(u => u.username === cleanUsername);
      if (existingUsername) {
        return res.status(400).json({ message: 'Username is already taken.' });
      }

      const existingEmail = inMemoryUsers.find(u => u.email === cleanEmail);
      if (existingEmail) {
        return res.status(400).json({ message: 'Mail ID is already registered.' });
      }

      const newUser = {
        _id: 'mem_' + Date.now(),
        name: name.trim(),
        username: cleanUsername,
        email: cleanEmail,
        password: hashedPassword,
        createdAt: new Date()
      };
      inMemoryUsers.push(newUser);

      const token = generateToken(newUser._id);

      return res.status(201).json({
        message: 'Account created successfully!',
        token,
        user: {
          id: newUser._id,
          name: newUser.name,
          username: newUser.username,
          email: newUser.email,
        },
      });
    }
  } catch (error) {
    console.error('Signup Error:', error);
    return res.status(500).json({ message: 'Server error during signup. ' + error.message });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user (Username, Password) & get token
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Please enter your Username and Password.' });
    }

    const cleanUsername = username.trim().toLowerCase();

    let user;
    if (isMongoConnected()) {
      user = await User.findOne({ username: cleanUsername });
    } else {
      user = inMemoryUsers.find(u => u.username === cleanUsername);
    }

    if (!user) {
      return res.status(400).json({ message: 'Invalid username or password.' });
    }

    // Match password hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid username or password.' });
    }

    const token = generateToken(user._id || user.id);

    return res.json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id || user.id,
        name: user.name,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({ message: 'Server error during login. ' + error.message });
  }
});

// @route   GET /api/auth/me
// @desc    Get logged in user profile
// @access  Protected
router.get('/me', protect, async (req, res) => {
  try {
    return res.json({
      user: req.user
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error fetching user profile.' });
  }
});

module.exports = router;
