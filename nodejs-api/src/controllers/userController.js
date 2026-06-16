const userRepository = require('../repositories/userRepository');

async function getActiveUsers(req, res, next) {
  try {
    const users = await userRepository.findActiveUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
}

module.exports = { getActiveUsers };
