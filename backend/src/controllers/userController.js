const User = require('../models/User');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json({
      message: 'Users fetched successfully.',
      data: users
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsers };
