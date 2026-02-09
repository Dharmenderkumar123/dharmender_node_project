// ModelRegistry.js - Central registry for all models
const db = require('./index');

// Export all models from the db object for easy access
module.exports = {
    User: db.User,
    Service: db.Service,
    FreelancerModel: db.FreelancerModel,
    Contact: db.Contact,
    DurationModel:db.DurationModel,
    Request: db.Request,
    OrderModel: db.OrderModel,
    sequelize: db.sequelize,
    Sequelize: db.Sequelize
};