const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define(
    "Employee",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      designation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "tb_designation",
          key: "id",
        },
      },
      emp_name: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
       password: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
      mobile: {
        type: DataTypes.STRING(15),
        allowNull: false,
        unique: true,
      },
      email: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true, // active by default
      },
      created_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      
      },
    },
    {
      sequelize,
      tableName: "tb_B2C_Employee",
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["id"],
        },
      ],
    }
  );
};
