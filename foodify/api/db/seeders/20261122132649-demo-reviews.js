'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    if(process.env.NODE_ENV !== "production") await queryInterface.bulkInsert("reviews",
    [
      { Id: 1, RestaurantId: 1, UserId: 1, Rating: 5, Comment: "Nagyon finom volt a pizza!" },
      { Id: 2, RestaurantId: 1, UserId: 2, Rating: 4, Comment: "Jó hely, gyors kiszolgálás." },
      { Id: 3, RestaurantId: 2, UserId: 3, Rating: 5, Comment: "Nagyon finom tészták." },
      { Id: 4, RestaurantId: 1, UserId: 1, Rating: 3, Comment: "Átlagos gyorsétterem." },
      { Id: 5, RestaurantId: 4, UserId: 4, Rating: 5, Comment: "Nagyon jó magyar ételek." },
      { Id: 6, RestaurantId: 5, UserId: 2, Rating: 5, Comment: "Finom sushi, szép környezet." },
      { Id: 7, RestaurantId: 6, UserId: 3, Rating: 4, Comment: "Jó hamburgerek." },
      { Id: 8, RestaurantId: 7, UserId: 4, Rating: 4, Comment: "Finom ételek, jó árak." },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("reviews", null);
  }
};