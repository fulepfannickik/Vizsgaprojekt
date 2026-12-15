'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    if(process.env.NODE_ENV !== "production") await queryInterface.bulkInsert("cuisines",
    [
      { Id: 1, Name: "Italian" },
      { Id: 2, Name: "Hungarian" },
      { Id: 3, Name: "American" },
      { Id: 4, Name: "Japanese" },
      { Id: 5, Name: "Mexican" },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("cuisines", null);
  }
};