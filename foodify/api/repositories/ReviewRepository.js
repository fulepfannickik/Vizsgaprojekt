const { Op } = require("sequelize");

class ReviewRepository
{
    constructor(model)
    {
        this.model = model;
    }

    async getReviews(filters = {}, include = [])
    {
        try
        {
            const where = {};

            if (filters.RestaurantId) where.RestaurantId = Number(filters.RestaurantId);
            if (filters.UserId) where.UserId = Number(filters.UserId);
            if (filters.Rating) where.Rating = Number(filters.Rating);
            if (filters.MinRating) where.Rating = { ...where.Rating, [Op.gte]: Number(filters.MinRating) };
            if (filters.MaxRating) where.Rating = { ...where.Rating, [Op.lte]: Number(filters.MaxRating) };

            return await this.model.findAll({ where, include });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async getReview({ Id, include = [] })
    {
        try
        {
            return await this.model.findOne({ where: { Id }, include });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async getReviewsByRestaurant({ RestaurantId, include = [] })
    {
        try
        {
            return await this.model.findAll({
                where: { RestaurantId: Number(RestaurantId) },
                include,
            });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async getReviewsByUser({ UserId, include = [] })
    {
        try
        {
            return await this.model.findAll({
                where: { UserId: Number(UserId) },
                include,
            });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async createReview({ reviewInfo })
    {
        try
        {
            return await this.model.create(reviewInfo);
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async updateReview({ Id, reviewInfo })
    {
        try
        {
            const [ affectedCount ] = await this.model.update(reviewInfo, { where: { Id } });
            if (affectedCount === 0) return { affectedCount, updated: null };

            const updated = await this.getReview({ Id });
            return { affectedCount, updated };
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async deleteReview({ Id })
    {
        try
        {
            const deleted = await this.getReview({ Id });
            const affectedCount = await this.model.destroy({ where: { Id } });

            return {
                message: `${affectedCount} Review(s) deleted successfully`,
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

module.exports = ReviewRepository;