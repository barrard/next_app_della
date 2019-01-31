const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/next_app')
  .then(connection => {
    logger.log('Connected to MongoDB')
  })
  .catch(error => {
    logger.log(error.message)
  })
