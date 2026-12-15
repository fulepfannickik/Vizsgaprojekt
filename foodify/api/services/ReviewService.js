const { BadRequestError, ValidationError } = require("../errors");

class ReviewService
{
    constructor(repository)
    {
        this.repository = repository;
    }

    async getReviews(filters = {}, include = [])
    {
        const validationError = new ValidationError("Something occured during query validation",
        {
            data: { filters },
        });

        for (const key of [ "Rating", "MinRating", "MaxRating" ])
        {
            if (filters[key] !== undefined && filters[key] !== "")
            {
                const rating = Number(filters[key]);
                if (!Number.isInteger(rating) || rating < 1 || rating > 5)
                {
                    validationError.errors.push(new BadRequestError(`${key} must be an integer between 1 and 5`,
                    {
                        details: { [key]: filters[key] },
                    }));
                }
            }
        }

        if (validationError.errors.length > 0) throw validationError;

        return await this.repository.getReviews(filters, include);
    }

    async getReview({ Id, include = [] })
    {
        return await this.repository.getReview({ Id, include });
    }

    async getReviewsByRestaurant({ RestaurantId, include = [] })
    {
        return await this.repository.getReviewsByRestaurant({ RestaurantId, include });
    }

    async getReviewsByUser({ UserId, include = [] })
    {
        return await this.repository.getReviewsByUser({ UserId, include });
    }

    async createReview({ reviewInfo })
    {
        this.validateReviewInfo({ reviewInfo, requiredFields: [ "RestaurantId", "UserId", "Rating" ] });

        return await this.repository.createReview({ reviewInfo });
    }

    async updateReview({ Id, reviewInfo })
    {
        this.validateReviewInfo({ reviewInfo });

        return await this.repository.updateReview({ Id, reviewInfo });
    }

    async deleteReview({ Id })
    {
        return await this.repository.deleteReview({ Id });
    }

    validateReviewInfo({ reviewInfo, requiredFields = [] })
    {
        const validationError = new ValidationError("Something occured during validation",
        {
            data: { reviewInfo },
            details: { requiredFields },
        });

        if (!reviewInfo)
        {
            validationError.errors.push(new BadRequestError("Missing review data",
            {
                data: { reviewInfo },
            }));
            throw validationError;
        }

        if (requiredFields.includes("RestaurantId") && !reviewInfo.RestaurantId)
        {
            validationError.errors.push(new BadRequestError("RestaurantId is required",
            {
                details: { RestaurantId: reviewInfo.RestaurantId },
            }));
        }

        if (requiredFields.includes("UserId") && !reviewInfo.UserId)
        {
            validationError.errors.push(new BadRequestError("UserId is required",
            {
                details: { UserId: reviewInfo.UserId },
            }));
        }

        if (requiredFields.includes("Rating") && (reviewInfo.Rating === undefined || reviewInfo.Rating === null))
        {
            validationError.errors.push(new BadRequestError("Rating is required",
            {
                details: { Rating: reviewInfo.Rating },
            }));
        }

        if (reviewInfo.Rating !== undefined && reviewInfo.Rating !== null)
        {
            const rating = Number(reviewInfo.Rating);
            if (!Number.isInteger(rating) || rating < 1 || rating > 5)
            {
                validationError.errors.push(new BadRequestError("Rating must be an integer between 1 and 5",
                {
                    details: { Rating: reviewInfo.Rating },
                }));
            }
        }

        if (validationError.errors.length > 0) throw validationError;
    }
}

module.exports = ReviewService;