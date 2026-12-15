'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("users",
    {
      Id:
      {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      UserName:
      {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      Email:
      {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      Password:
      {
        type: Sequelize.STRING,
        allowNull: false,
      },

      CreatedAt:
      {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("users");
  }
};