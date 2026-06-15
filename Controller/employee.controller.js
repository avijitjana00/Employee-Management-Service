
const service = require("../Service/employee.service");

async function employeeManagement(req, res){
    try{
        const result = await service.employeeManagement(req.body);

        return res.status(200).json({ success: true, message: "Employee details saved", data: result})
    }catch(err){
        return res.status(500).json({ success: false, message: err.message})
    }
}

module.exports = {
    employeeManagement
}