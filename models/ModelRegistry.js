const db = require('./index');

// Export all models from the db object for easy access
module.exports = {
    User: db.User,
    sequelize: db.sequelize,
    Sequelize: db.Sequelize
};