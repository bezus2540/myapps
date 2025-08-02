module.exports = function (req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token !== 'mysecrettoken') {
    return res.status(401).json({ message: 'Invalid token' });
  }

  next();
};
