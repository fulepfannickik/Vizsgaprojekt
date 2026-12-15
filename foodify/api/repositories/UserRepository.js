const { Op } = require("sequelize");

class UserRepository
{
    constructor(model)
    {
        this.model = model;
    }

    async getUsers(filters = {})
    {
        try
        {
            const where = {};

            if (filters.UserName) where.UserName = { [Op.like]: `%${filters.UserName}%` };
            if (filters.Email) where.Email = filters.Email;

            return await this.model.findAll({ where });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async getUser({ Id })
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

    async getUserByEmail({ Email })
    {
        try
        {
            return await this.model.findOne({ where: { Email } });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async getUserByUserName({ UserName })
    {
        try
        {
            return await this.model.findOne({ where: { UserName } });
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async createUser({ userInfo })
    {
        try
        {
            return await this.model.create(userInfo);
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async updateUser({ Id, userInfo })
    {
        try
        {
            const [ affectedCount ] = await this.model.update(userInfo, { where: { Id } });
            if (affectedCount === 0) return { affectedCount, updated: null };

            const updated = await this.getUser({ Id });
            return { affectedCount, updated };
        }
        catch (error)
        {
            console.error(error);
        }
    }

    async deleteUser({ Id })
    {
        try
        {
            const deleted = await this.getUser({ Id });
            const affectedCount = await this.model.destroy({ where: { Id } });

            return {
                message: `${affectedCount} User(s) deleted successfully`,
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

module.exports = UserRepository;