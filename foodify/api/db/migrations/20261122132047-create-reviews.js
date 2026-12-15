'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("reviews",
    {
      Id:
      {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      RestaurantId:
      {
        type: Sequelize.INTEGER,

        references:
        {
          model: "restaurants",
          key: "Id",
        },

        allowNull: false,

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },

      UserId:
      {
        type: Sequelize.INTEGER,

        references:
        {
          model: "users",
          key: "Id",
        },

        allowNull: false,

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },

      Rating:
      {
        type: Sequelize.INTEGER,
        allowNull: false,
      },

      Comment:
      {
        type: Sequelize.TEXT,
        allowNull: true,
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("reviews");
  }
};