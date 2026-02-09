'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('services', [
      {
        service_name: 'video_call',
        service_id: '1',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        service_name: 'audio_call',
        service_id: '2',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        service_name: 'chat',
        service_id: '3',
        created_at: new Date(),
        updated_at: new Date()
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    // This will delete all entries from the services table if you undo the seed
    await queryInterface.bulkDelete('services', null, {});
  }
};