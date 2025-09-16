const express = require('express');
const app = express();
const AuthController = require("./controller");
const Validation = require("../../validators/index");
const  {generateToken, verifyToken} = require('../../middelware/authentication')

app.post("/login", Validation.loginValidator, AuthController.login);

module.exports = app