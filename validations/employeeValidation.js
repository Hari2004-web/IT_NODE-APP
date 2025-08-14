const Joi = require('joi');

const employeeSchema = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    department: Joi.string().valid('SALES', 'OPERATIONS', 'IT').required(),
    is_active: Joi.number().valid(0, 1).required(),
    status: Joi.number().integer().required(),
    created_by: Joi.object().required()
});

module.exports = { employeeSchema };
