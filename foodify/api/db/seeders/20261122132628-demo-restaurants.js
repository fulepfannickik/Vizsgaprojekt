'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    if(process.env.NODE_ENV !== "production") await queryInterface.bulkInsert("restaurants",
    [
      { Id: 1, Name: "Pizza Hut", Description: null, City: "Budapest", Address: null, Phone: null, Website: null, AveragePrice: 3500, HasVeganOptions: false, HasGlutenFreeOptions: false, HasDelivery: true, CuisineId: 1 },
      { Id: 2, Name: "Vapiano", Description: null, City: "Budapest", Address: null, Phone: null, Website: null, AveragePrice: 6500, HasVeganOptions: true, HasGlutenFreeOptions: false, HasDelivery: true, CuisineId: 3 },
      { Id: 4, Name: "21 Magyar Vendéglő", Description: null, City: "Budapest", Address: null, Phone: null, Website: null, AveragePrice: 9500, HasVeganOptions: false, HasGlutenFreeOptions: true, HasDelivery: false, CuisineId: 2 },
      { Id: 5, Name: "Sushi Sei", Description: null, City: "Budapest", Address: null, Phone: null, Website: null, AveragePrice: 12000, HasVeganOptions: true, HasGlutenFreeOptions: true, HasDelivery: false, CuisineId: 4 },
      { Id: 6, Name: "Bamba Marha", Description: null, City: "Budapest", Address: null, Phone: null, Website: null, AveragePrice: 4500, HasVeganOptions: false, HasGlutenFreeOptions: false, HasDelivery: true, CuisineId: 3 },
      { Id: 7, Name: "Bellozzo", Description: null, City: "Szeged", Address: null, Phone: null, Website: null, AveragePrice: 4000, HasVeganOptions: true, HasGlutenFreeOptions: false, HasDelivery: true, CuisineId: 1 },
    ]);

    return;
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("restaurants", null);
  }
};