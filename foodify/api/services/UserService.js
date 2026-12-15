const { BadRequestError, ValidationError } = require("../errors");

class UserService
{
    constructor(repository)
    {
        this.repository = repository;
    }

    async getUsers(filters = {})
    {
        return await this.repository.getUsers(filters);
    }

    async getUser({ Id })
    {
        return await this.repository.getUser({ Id });
    }

    async getUserByEmail({ Email })
    {
        if (!Email)
        {
            throw new ValidationError("Something occured during query validation",
            {
                errors: [
                    new BadRequestError("Email is required", { details: { Email } }),
                ],
            });
        }

        return await this.repository.getUserByEmail({ Email });
    }

    async getUserByUserName({ UserName })
    {
        if (!UserName)
        {
            throw new ValidationError("Something occured during query validation",
            {
                errors: [
                    new BadRequestError("UserName is required", { details: { UserName } }),
                ],
            });
        }

        return await this.repository.getUserByUserName({ UserName });
    }

    async createUser({ userInfo })
    {
        this.validateUserInfo({ userInfo, requiredFields: [ "UserName", "Email", "Password" ] });

        return await this.repository.createUser({ userInfo });
    }

    async updateUser({ Id, userInfo })
    {
        this.validateUserInfo({ userInfo });

        return await this.repository.updateUser({ Id, userInfo });
    }

    async deleteUser({ Id })
    {
        return await this.repository.deleteUser({ Id });
    }

    validateUserInfo({ userInfo, requiredFields = [] })
    {
        const validationError = new ValidationError("Something occured during validation",
        {
            data: { userInfo },
            details: { requiredFields },
        });

        if (!userInfo)
        {
            validationError.errors.push(new BadRequestError("Missing user data",
            {
                data: { userInfo },
            }));
            throw validationError;
        }

        if (requiredFields.includes("UserName") && !userInfo.UserName)
        {
            validationError.errors.push(new BadRequestError("UserName is required",
            {
                details: { UserName: userInfo.UserName },
            }));
        }

        if (requiredFields.includes("Email") && !userInfo.Email)
        {
            validationError.errors.push(new BadRequestError("Email is required",
            {
                details: { Email: userInfo.Email },
            }));
        }

        if (userInfo.Email !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userInfo.Email))
        {
            validationError.errors.push(new BadRequestError("Email format is invalid",
            {
                details: { Email: userInfo.Email },
            }));
        }

        if (requiredFields.includes("Password") && !userInfo.Password)
        {
            validationError.errors.push(new BadRequestError("Password is required",
            {
                details: { Password: userInfo.Password },
            }));
        }

        if (validationError.errors.length > 0) throw validationError;
    }
}

module.exports = UserService;