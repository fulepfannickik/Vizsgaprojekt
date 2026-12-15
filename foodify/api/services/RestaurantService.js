const { BadRequestError, ValidationError } = require("../errors");

class RestaurantService
{
    constructor(repository)
    {
        this.repository = repository;
    }

    async getRestaurants(filters = {})
    {
        const validationError = new ValidationError("Something occured during query validation",
        {
            data: { filters },
        });

        if (filters.MaxPrice !== undefined && filters.MaxPrice !== "")
        {
            const price = Number(filters.MaxPrice);
            if (Number.isNaN(price) || price < 0)
            {
                validationError.errors.push(new BadRequestError("MaxPrice must be a non-negative number",
                {
                    details: { MaxPrice: filters.MaxPrice },
                }));
            }
        }

        if (validationError.errors.length > 0) throw validationError;

        return await this.repository.getRestaurants(filters);
    }

    async getRestaurant({ Id })
    {
        return await this.repository.getRestaurant({ Id });
    }

    async createRestaurant({ restaurantInfo })
    {
        this.validateRestaurantInfo({ restaurantInfo, requiredFields: [ "Name", "City", "CuisineId" ] });

        return await this.repository.createRestaurant({ restaurantInfo });
    }

    async updateRestaurant({ Id, restaurantInfo })
    {
        this.validateRestaurantInfo({ restaurantInfo });

        return await this.repository.updateRestaurant({ Id, restaurantInfo });
    }

    async deleteRestaurant({ Id })
    {
        return await this.repository.deleteRestaurant({ Id });
    }

    validateRestaurantInfo({ restaurantInfo, requiredFields = [] })
    {
        const validationError = new ValidationError("Something occured during validation",
        {
            data: { restaurantInfo },
            details: { requiredFields },
        });

        if (!restaurantInfo)
        {
            validationError.errors.push(new BadRequestError("Missing restaurant data",
            {
                data: { restaurantInfo },
            }));
            throw validationError;
        }

        if (requiredFields.includes("Name") && !restaurantInfo.Name)
        {
            validationError.errors.push(new BadRequestError("Name is required",
            {
                details: { Name: restaurantInfo.Name },
            }));
        }

        if (requiredFields.includes("City") && !restaurantInfo.City)
        {
            validationError.errors.push(new BadRequestError("City is required",
            {
                details: { City: restaurantInfo.City },
            }));
        }

        if (requiredFields.includes("CuisineId") && !restaurantInfo.CuisineId)
        {
            validationError.errors.push(new BadRequestError("CuisineId is required",
            {
                details: { CuisineId: restaurantInfo.CuisineId },
            }));
        }

        if (validationError.errors.length > 0) throw validationError;
    }
}

module.exports = RestaurantService;