'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.json')[env];
const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

// Import model classes
const User = require('./UserModel');
const Service = require('./ServiceModel');
const FreelancerModel = require('./FreelancerModel');
const Contact = require('./ContactModel');
const Request = require('./RequestModel');
const DurationModel = require('./DurationModel');
const OrderModel = require('./OrderModel');


// Initialize models
db.User = User.init(sequelize, Sequelize.DataTypes);
db.Service = Service.init(sequelize, Sequelize.DataTypes);
db.FreelancerModel = FreelancerModel.init(sequelize, Sequelize.DataTypes);
db.Contact = Contact.init(sequelize, Sequelize.DataTypes);
db.Request = Request.init(sequelize, Sequelize.DataTypes);
db.DurationModel=DurationModel.init(sequelize,Sequelize.DataTypes)
db.OrderModel=OrderModel.init(sequelize,Sequelize.DataTypes)

// Set up associations
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
