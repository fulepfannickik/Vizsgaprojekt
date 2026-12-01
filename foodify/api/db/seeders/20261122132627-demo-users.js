'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();

    if(process.env.NODE_ENV !== "production") await queryInterface.bulkInsert("users",
    [
      { Id: 1, UserName: "nikol01", Email: "nikol@example.com", Password: "password123", CreatedAt: now },
      { Id: 2, UserName: "pisti22", Email: "pisti@example.com", Password: "password123", CreatedAt: now },
      { Id: 3, UserName: "virag15", Email: "virag@example.com", Password: "password123", CreatedAt: now },
      { Id: 4, UserName: "fanni99", Email: "fanni@example.com", Password: "password123", CreatedAt: now },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", null);
  }
};