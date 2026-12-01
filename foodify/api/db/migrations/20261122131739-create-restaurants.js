'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("restaurants",
    {
      Id:
      {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      Name:
      {
        type: Sequelize.STRING,
        allowNull: false,
      },

      Description:
      {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      City:
      {
        type: Sequelize.STRING,
        allowNull: false,
      },

      Address:
      {
        type: Sequelize.STRING,
        allowNull: true,
      },

      Phone:
      {
        type: Sequelize.STRING,
        allowNull: true,
      },

      Website:
      {
        type: Sequelize.STRING,
        allowNull: true,
      },

      AveragePrice:
      {
        type: Sequelize.INTEGER,
        allowNull: true,
      },

      HasVeganOptions:
      {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },

      HasGlutenFreeOptions:
      {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },

      HasDelivery:
      {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },

      CuisineId:
      {
        type: Sequelize.INTEGER,

        references:
        {
          model: "cuisines",
          key: "Id",
        },

        allowNull: false,

        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("restaurants");
  }
};