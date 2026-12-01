const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Restaurant extends Model {}

  Restaurant.init(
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
      },
      Description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      City: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      Address: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      Phone: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      Website: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      AveragePrice: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      HasVeganOptions: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      HasGlutenFreeOptions: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      HasDelivery: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      CuisineId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Restaurant",
      tableName: "restaurants",
      freezeTableName: true,
      timestamps: false,
    }
  );

  return Restaurant;
};