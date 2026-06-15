CREATE TABLE department(
    departmentId int auto_increment primary key,
    createdAt timestamp default current_timestamp,
    updatedAt timestamp default current_timestamp ON UPDATE current_timestamp
)