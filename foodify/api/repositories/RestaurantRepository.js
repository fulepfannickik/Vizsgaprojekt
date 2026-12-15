const { Op } = require("sequelize");

class RestaurantRepository
{
    constructor(model)
    {
        this.model = model;
    }

    async getRestaurants(filters = {})
    {
        try
        {
            const where = {};

            if (filters.Name) where.Name = { [Op.like]: `%${filters.Name}%` };
            if (filters.City) where.City = filters.City;
            if (filters.MaxPrice) where.AveragePrice = { [Op.lte]: Number(filters.MaxPrice) };
            if (filters.HasVeganOptions !== undefined) where.HasVeganOptions = Boolean(filters.HasVeganOptions);
            if (filters.HasGlutenFreeOptions !== undefined) where.HasGlutenFreeOptions = Boolean(filters.HasGlutenFreeOptions);
            if (filters.HasDelivery !== undefined) where.HasDelivery = Boolean(filters.HasDelivery);

            return await this.model.findAll({ where });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async getRestaurant({ Id })
    {
        try
        {
            return await this.model.findOne({ where: { Id } });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async createRestaurant({ restaurantInfo })
    {
        try
        {
            return await this.model.create(restaurantInfo);
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async updateRestaurant({ Id, restaurantInfo })
    {
        try
        {
            const [ affectedCount ] = await this.model.update(restaurantInfo, { where: { Id } });
            if (affectedCount === 0) return { affectedCount, updated: null };

            const updated = await this.getRestaurant({ Id });
            return { affectedCount, updated };
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async deleteRestaurant({ Id })
    {
        try
        {
            const deleted = await this.getRestaurant({ Id });
            const affectedCount = await this.model.destroy({ where: { Id } });

            return {
                message: `${affectedCount} Restaurant(s) deleted successfully`,
                affectedCount,
                deleted,
            };
        }
        catch (error)
        {
            console.error(error);
        }
    }
}

module.exports = RestaurantRepository;