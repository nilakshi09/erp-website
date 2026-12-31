const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const verifyGoogleToken = require('../utils/verifyGoogleToken');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

function createToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function authPayload(user) {
  return {
    token: createToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

async function register(req, res) {
  try {
    const name = cleanString(req.body?.name);
    const email = cleanString(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (!EMAIL_PATTERN.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return res
        .status(400)
        .json({ message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered. Please sign in.' });
    }

    // Public sign-up only ever creates clients; admins come from scripts/createAdmin.js.
    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: 'client',
    });

    return res.status(201).json({ message: 'User registered successfully', ...authPayload(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Email already registered. Please sign in.' });
    }
    console.error('[Auth] Register failed:', error.message);
    return res.status(500).json({ message: 'Registration failed' });
  }
}

async function login(req, res) {
  try {
    const email = cleanString(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    // Google-only accounts have no password to compare against.
    const isPasswordValid = user?.password ? await bcrypt.compare(password, user.password) : false;
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    return res.json(authPayload(user));
  } catch (error) {
    console.error('[Auth] Login failed:', error.message);
    return res.status(500).json({ message: 'Login failed' });
  }
}

// Signs in with a Google ID token, creating or linking the account on first use.
async function googleLogin(req, res) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return res.status(503).json({ message: 'Google sign-in is not set up yet' });
  }

  const credential = cleanString(req.body?.credential);
  if (!credential) {
    return res.status(400).json({ message: 'Google credential is required' });
  }

  let profile;
  try {
    profile = await verifyGoogleToken(credential, clientId);
  } catch (error) {
    console.error('[Auth] Google token rejected:', error.message);
    return res.status(401).json({ message: 'Google sign-in failed. Please try again.' });
  }
  if (!profile.email || !profile.email_verified) {
    return res.status(401).json({ message: 'Your Google email is not verified' });
  }

  try {
    const email = profile.email.toLowerCase();
    let user = await User.findOne({ googleId: profile.sub });
    if (!user) {
      user = await User.findOne({ email });
      if (user?.googleId) {
        return res.status(409).json({ message: 'This email is linked to another Google account' });
      }
      if (user) {
        user.googleId = profile.sub;
        await user.save();
      } else {
        user = await User.create({
          name: profile.name || email.split('@')[0],
          email,
          googleId: profile.sub,
          role: 'client',
        });
      }
    }
    return res.json(authPayload(user));
  } catch (error) {
    console.error('[Auth] Google login failed:', error.message);
    return res.status(500).json({ message: 'Google sign-in failed. Please try again.' });
  }
}

async function getClients(req, res) {
  try {
    const clients = await User.find({ role: 'client' })
      .select('name email createdAt')
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ clients });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load clients', error: error.message });
  }
}

module.exports = { register, login, googleLogin, getClients };
