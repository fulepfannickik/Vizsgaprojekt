const { Op } = require("sequelize");

class CuisineRepository
{
    constructor(model)
    {
        this.model = model;
    }

    async getCuisines(filters = {})
    {
        try
        {
            const where = {};

            if (filters.Name) where.Name = { [Op.like]: `%${filters.Name}%` };

            return await this.model.findAll({ where });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async getCuisine({ Id })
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

    async createCuisine({ cuisineInfo })
    {
        try
        {
            return await this.model.create(cuisineInfo);
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async updateCuisine({ Id, cuisineInfo })
    {
        try
        {
            const [ affectedCount ] = await this.model.update(cuisineInfo, { where: { Id } });
            if (affectedCount === 0) return { affectedCount, updated: null };

            const updated = await this.getCuisine({ Id });
            return { affectedCount, updated };
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async deleteCuisine({ Id })
    {
        try
        {
            const deleted = await this.getCuisine({ Id });
            const affectedCount = await this.model.destroy({ where: { Id } });

            return {
                message: `${affectedCount} Cuisine(s) deleted successfully`,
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

module.exports = CuisineRepository;