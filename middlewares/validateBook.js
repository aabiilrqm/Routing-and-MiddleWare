module.exports = function (req, res, next) {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({
      message: "Validation failed: title and author are required",
    });
  }
  next();
};
