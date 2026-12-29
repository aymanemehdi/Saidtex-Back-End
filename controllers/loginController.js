const User = require('../models/user');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(401).json({ message: "Email does not exist" });
    }

    let passwordMatches;
    if (user.password.startsWith('$2')) {
      passwordMatches = await user.comparePassword(password);
    } else {
      passwordMatches = user.password === password;
    }

    if (!passwordMatches) {
      return res.status(401).json({ message: "Password incorrect" });
    }

    if (!user.password.startsWith('$2')) {
      user.password = password;
      await user.save();
    }

    const token = generateToken(user.email, user._id);

    res.status(200).json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const generateToken = (email, _id) => {
  return jwt.sign(
    { email, _id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
  );
};