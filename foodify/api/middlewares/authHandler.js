const { UnauthorizedError, ForbiddenError } = require("../errors");


function isUserLoggedIn(req, res, next) {
    return next();
}

function isUserAdmin(req, res, next) {
    return next();
}

module.exports = {
    isUserLoggedIn,
    isUserAdmin,
};