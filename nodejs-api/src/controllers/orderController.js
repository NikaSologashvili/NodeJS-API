const orderRepository = require('../repositories/orderRepository');

async function countOrdersByStatus(req, res, next) {
  try {
    const counts = await orderRepository.countByStatus();
    res.json(counts);
  } catch (error) {
    next(error);
  }
}

async function getTopSpenders(req, res, next) {
  try {
    const topSpenders = await orderRepository.findTopSpenders(5);
    res.json(topSpenders);
  } catch (error) {
    next(error);
  }
}

module.exports = { countOrdersByStatus, getTopSpenders };
