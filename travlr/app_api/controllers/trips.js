const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
// Regardless of outcome, response must include HTTP status code
// and JSON representation of the requesting client
const tripsList = async (req, res) => {
  const q = await Model
    .find({}) // No filter, return all records
    .exec();

  // Uncomment the following line to show results of query on the console
  // console.log(q);

  if (!q) {
    // Database returned no data
    return res
      .status(404)
      .json(q);
  } else {
    // Return resulting trip list
    return res
      .status(200)
      .json(q);
  }
};

// GET: /trips/:tripCode - lists one trip by code
const tripsFindByCode = async (req, res) => {
  const q = await Model
    .find({ 'code': req.params.tripCode }) // Return single record by code
    .exec();

  // Uncomment the following line to show results of query on the console
  // console.log(q);

  if (!q || q.length === 0) {
    // Database returned no data
    return res
      .status(404)
      .json({ "message": "Trip not found" });
  } else {
    // Return resulting trip
    return res
      .status(200)
      .json(q);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};