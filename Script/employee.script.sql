CREATE TABLE employee(
    employeeId int auto_increment primary key,
    name varchar(100) NOT NULL,
    email varchar(250) UNIQUE NOT NULL,
    salary int,
    role varchar(100) NOT NULL,
    CONSTRAINT fk_department
    FOREIGN KEY (departmentId)
    REFERENCES department(departmentId),
    createdAt timestamp default current_timestamp,
    updatedAt timestamp default current_timestamp ON UPDATE current_timestamp
)


