const JWT = require('jsonwebtoken');

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).send({
        success: false,
        message: 'No token provided or format is invalid',
      });
    }

    const token = authHeader.split(' ')[1];

    JWT.verify(token, process.env.JWT_SECRET, (err, decode) => {
      if (err) {
        return res.status(401).send({
          success: false,
          message: 'Unauthorized User',
        });
      } else {
        req.userId = decode.id;
        next();
      }
    });
  } catch (error) {
    console.error('Token error:', error.message || error);
    res.status(400).send({
      success: false,
      message: 'Token verification failed',
      error: error.message || error,
    });
  }
};
