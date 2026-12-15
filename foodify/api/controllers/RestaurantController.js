const db = require("../db");

const { restaurantService } = require("../services")(db);

async function getRestaurants(req, res, next)
{
    const restaurants = await restaurantService.getRestaurants(req.query);

    res.status(200).json(restaurants);
}


async function createRestaurant(req, res, next)
{
    const { Name, Description, City, Address, Phone, Website, AveragePrice, HasVeganOptions, HasGlutenFreeOptions, HasDelivery, CuisineId } = req.body || {};

    const restaurantInfo =
    {
        Name,
        Description,
        City,
        Address,
        Phone,
        Website,
        AveragePrice,
        HasVeganOptions,
        HasGlutenFreeOptions,
        HasDelivery,
        CuisineId,
    };

    res.status(201).json(await restaurantService.createRestaurant({ restaurantInfo }));
}

async function updateRestaurant(req, res, next)
{
    const { Name, Description, City, Address, Phone, Website, AveragePrice, HasVeganOptions, HasGlutenFreeOptions, HasDelivery, CuisineId } = req.body || {};

    res.status(200).json(await restaurantService.updateRestaurant(
    {
        Id: req.params.Id,
        restaurantInfo:
        {
            Name,
            Description,
            City,
            Address,
            Phone,
            Website,
            AveragePrice,
            HasVeganOptions,
            HasGlutenFreeOptions,
            HasDelivery,
            CuisineId,
        }
    }));
}

async function deleteRestaurant(req, res, next)
{
    res.status(200).json(await restaurantService.deleteRestaurant({ Id: req.params.Id }));
}

module.exports =
{
    getRestaurants,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
}