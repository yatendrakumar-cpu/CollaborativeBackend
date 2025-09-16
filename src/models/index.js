const { Sequelize } = require('sequelize');
const _employee = require('./employee')

const initModels = function (sequelize) {
  const EmployeeModel = _employee(sequelize, Sequelize)
  return {
    EmployeeModel
  };
};

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, 'Anuradha9634(^#$', {
    host: process.env.DB_HOST,
    port: 1433,          
    dialect: 'mssql',
    dialectOptions: {
      options: {
        encrypt: false,             
        trustServerCertificate: true, 
      },
    }
  });

module.exports = initModels(sequelize);
module.exports.sequelize = sequelize;
