// const app = require('../controllers/dashboad/routes')
const express = require('express')
const app = express();
const authRoutes=require('../authController/routes');
// const DashboardRoutes = require('../controllers/dashboad/routes')
const { verifyToken } = require('../../middelware/authentication');

app.use('/', authRoutes)
// app.use('/dashboard',verifyToken,DashboardRoutes)

module.exports = app