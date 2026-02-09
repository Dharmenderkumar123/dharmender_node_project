const { body, param, query } = require('express-validator');

exports.saveContactValidator = [
  body('name')
    .notEmpty()
    .withMessage('Please enter your name'),

  body('phone')
    .isLength({ min: 10 })
    .withMessage('Please enter phone numner'),

    body('notes')
    .notEmpty()
    .withMessage('Please enter a short note')
];
