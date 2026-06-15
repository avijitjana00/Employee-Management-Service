module.exports = (sequelize, DataTypes) => {

    const Employee = sequelize.define(
        "employee",
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },

            name: {
                type: DataTypes.STRING,
                allowNull: false
            },

            email: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },

            departmentId: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            salary: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false
            }
        },
        {
            tableName: "employee",
            timestamps: true
        }
    );

    Employee.associate = (models) => {

        Employee.belongsTo(
            models.department,
            {
                foreignKey: "departmentId",
                as: "department"
            }
        );

    };

    return Employee;
};