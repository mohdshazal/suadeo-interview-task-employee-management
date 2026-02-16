import EmployeeAPI from "../api/EmployeeAPI.js";
import Employee from "../models/Employee.js";
import EmployeeCollection from "../models/EmployeeCollection.js";

export default class DataService {
  constructor() {
    this.api = new EmployeeAPI("https://dummyjson.com/users");
    this.collection = new EmployeeCollection();
  }

  async loadEmployees() {
    const data = await this.api.fetchEmployees();

    const employees = data.users.map(
      (user) =>
        new Employee({
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          department: user.company?.department,
          role: user.company?.title,
        }),
    );

    this.collection.setEmployees(employees);

    return employees;
  }
}
