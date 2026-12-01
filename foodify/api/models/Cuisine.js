const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Cuisine extends Model {}

  Cuisine.init(
    {
      Id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      Name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      sequelize,
      modelName: "Cuisine",
      tableName: "cuisines",
      freezeTableName: true,
      timestamps: false,
    }
  );

  return Cuisine;
};