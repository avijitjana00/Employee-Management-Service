module.exports = (sequelize, DataTypes) => {

    const Department = sequelize.define(
        "department",
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },

            departmentName: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            tableName: "department",
            timestamps: true
        }
    );

    Department.associate = (models) => {

        Department.hasMany(
            models.employee,
            {
                foreignKey: "departmentId",
                as: "employee"
            }
        );

    };

    return Department;
};