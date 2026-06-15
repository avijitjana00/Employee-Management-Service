const { Employee, Department } = require("../models");

async function employeeManagement(body){
   try{
        //destructure employee details
        const { name, email, departmentId, salary, role } = body;

        const existingEmployee = await Employee.findOne({ where: { email }});

    if (existingEmployee) throw new Error( "Email already exists" );

    // Check department exists

    const department = await Department.findByPk( departmentId  );

    if (!department) throw new Error( "Department not found" );

    // Create Employee

    const employee = await Employee.create({ name, email, departmentId, salary });

    return employee; 

   }catch(err){
        console.log("Error while adding employee details", err.message);
        throw err;
   }

}

module.exports = {
    employeeManagement
}