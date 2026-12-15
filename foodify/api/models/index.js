module.exports = (sequelize) => {
  const Cuisines = require("./Cuisine")(sequelize);
  const Restaurants = require("./Restaurant")(sequelize);
  const Users = require("./User")(sequelize);
  const Reviews = require("./Review")(sequelize);

  //#region Cuisines <> Restaurants
  Cuisines.hasMany(Restaurants, {
    foreignKey: {
      name: "CuisineId",
    },
    sourceKey: "Id",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
    as: "restaurants",
  });

  Restaurants.belongsTo(Cuisines, {
    foreignKey: "CuisineId",
    targetKey: "Id",
    as: "cuisine",
  });
  //#endregion

  //#region Restaurants <> Reviews
  Restaurants.hasMany(Reviews, {
    foreignKey: {
      name: "RestaurantId",
    },
    sourceKey: "Id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
    as: "reviews",
  });

  Reviews.belongsTo(Restaurants, {
    foreignKey: "RestaurantId",
    targetKey: "Id",
    as: "restaurant",
  });
  //#endregion

  //#region Users <> Reviews
  Users.hasMany(Reviews, {
    foreignKey: {
      name: "UserId",
    },
    sourceKey: "Id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
    as: "reviews",
  });

  Reviews.belongsTo(Users, {
    foreignKey: "UserId",
    targetKey: "Id",
    as: "user",
  });
  //#endregion

  return { Cuisines, Restaurants, Users, Reviews };
};