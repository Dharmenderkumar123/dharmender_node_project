'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('orders', 'payment_status', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'pending', // you can change default if needed
      after: 'request_id' // optional: only works in MySQL
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('orders', 'payment_status');
  }
};
