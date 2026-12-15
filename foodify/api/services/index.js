const CuisineRepository = require("../repositories/CuisineRepository");
const CuisineService = require("./CuisineService");

const RestaurantRepository = require("../repositories/RestaurantRepository");
const RestaurantService = require("./RestaurantService");

const UserRepository = require("../repositories/UserRepository");
const UserService = require("./UserService");

const ReviewRepository = require("../repositories/ReviewRepository");
const ReviewService = require("./ReviewService");

module.exports = (db) =>
{
    const cuisineRepository = new CuisineRepository(db.Cuisines);
    const cuisineService = new CuisineService(cuisineRepository);

    const restaurantRepository = new RestaurantRepository(db.Restaurants);
    const restaurantService = new RestaurantService(restaurantRepository);

    const userRepository = new UserRepository(db.Users);
    const userService = new UserService(userRepository);

    const reviewRepository = new ReviewRepository(db.Reviews);
    const reviewService = new ReviewService(reviewRepository);

    return {
        cuisineService,
        restaurantService,
        userService,
        reviewService,
    };
};