const mongoose = require("mongoose");

function validateObjectId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    const error = new Error("Invalid ID");
    error.statusCode = 400;
    return next(error);
  }

  next();
}

module.exports = validateObjectId;
