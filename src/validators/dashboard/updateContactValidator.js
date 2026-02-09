const { body, param, query } = require('express-validator');

exports.updateContactValidator = [
  body('id')
    .notEmpty()
    .withMessage('Please enter contact id'),
];
