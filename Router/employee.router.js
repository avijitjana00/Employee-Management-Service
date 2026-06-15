
const controller = require("../Controller/employee.controller");
const middleware = require("../middleware/auth.middleware");
const validator = require("../Validator/employee.validator");

module.exports = function(router){
    router.post("/employees", validator.validateEmployee, middleware.authentication, controller.employeeManagement);
}