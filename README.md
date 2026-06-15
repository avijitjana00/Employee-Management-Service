## Task BreakDown
  # Employee Management API
    Create an API endpoint:
      POST /employees
        Request:
        {
          "name": "John Doe",
          "email": "john@example.com",
          "departmentId": 1,
          "salary": 50000
        }

  # Requirements

    Validate all fields.

    Email must be unique.

    Department must exist.

    Save employee in database.

    Return proper HTTP status codes.

    Handle errors properly.

    Use async/await.

    Follow clean code practices.

    RBAC for this api endpoint

    Roles:
      1. Admin
      2. Employee

