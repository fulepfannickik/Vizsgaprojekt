const { BadRequestError, ValidationError } = require("../errors");

class CuisineService
{
    constructor(repository)
    {
        this.repository = repository;
    }

    async getCuisines(filters = {})
    {
        return await this.repository.getCuisines(filters);
    }

    async getCuisine({ Id })
    {
        return await this.repository.getCuisine({ Id });
    }

    async createCuisine({ cuisineInfo })
    {
        this.validateCuisineInfo({ cuisineInfo, requiredFields: [ "Name" ] });

        return await this.repository.createCuisine({ cuisineInfo });
    }

    async updateCuisine({ Id, cuisineInfo })
    {
        this.validateCuisineInfo({ cuisineInfo, requiredFields: [ "Name" ] });

        return await this.repository.updateCuisine({ Id, cuisineInfo });
    }

    async deleteCuisine({ Id })
    {
        return await this.repository.deleteCuisine({ Id });
    }

    validateCuisineInfo({ cuisineInfo, requiredFields = [] })
    {
        const validationError = new ValidationError("Something occured during validation",
        {
            data: { cuisineInfo },
            details: { requiredFields },
        });

        if (!cuisineInfo)
        {
            validationError.errors.push(new BadRequestError("Missing cuisine data",
            {
                data: { cuisineInfo },
            }));
            throw validationError;
        }

        if (requiredFields.includes("Name") && !cuisineInfo.Name)
        {
            validationError.errors.push(new BadRequestError("Name is required",
            {
                details: { Name: cuisineInfo.Name },
            }));
        }

        if (validationError.errors.length > 0) throw validationError;
    }
}

module.exports = CuisineService;