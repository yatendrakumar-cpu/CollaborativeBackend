require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const {sequelize} = require('./src/models');
const app = express();
var bodyParser = require('body-parser');
const routes = require('./src/routes')
sequelize.authenticate()
  .then(() => console.log('Database connected successfully.'))
  .catch((err) => console.error('Unable to connect to the database:', err));

app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later.',
  option : {
    skip: (req, res) => {
      if (req.path.startsWith('/api/v1/auth')) {
        return false;
      }
    }
  }
});

// app.use(limiter);
app.use('/api/admin/v1', routes)
app.get('/', function(req, res, next) {
  res.send('Welcome!');
});

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
