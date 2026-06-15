const Joi = require("joi");
const constants = require("../common/constants");

module.exports = {
    validateEmployee
};

function validateEmployee(req, res, next) {
    const request = Joi.object({
         name: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required(),

        email: Joi.string()
            .email()
            .required(),

        departmentId: Joi.number()
            .integer()
            .positive()
            .required(),

        salary: Joi.number()
            .positive()
            .required()
    });
    const { error } = request.validate(req.body);

    if (error) {
        let errorMessage = error.details[0].context.label;
        let displayMessage = errorMessage;

        if (["name", "email", "departmentId", "salary"].includes(errorMessage) || error.details[0].type === "object.allowUnknown") {
            displayMessage = constants.BAD_REQUEST;
        }
        if (!errorMessage) {
            displayMessage = constants.INVALID_DATA_STRING;
        }
        return res;
    }
    next();
}