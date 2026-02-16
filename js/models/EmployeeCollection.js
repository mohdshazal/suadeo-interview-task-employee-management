export default class EmployeeCollection {
  constructor() {
    this.employees = [];
  }

  // Set full employees
  setEmployees(list) {
    this.employees = list;
  }

  // Get all employees
  getAll() {
    return this.employees;
  }

  // Search by name or email
  search(term) {
    if (!term) return this.employees;

    return this.employees.filter(
      (emp) =>
        emp.fullName.toLowerCase().includes(term.toLowerCase()) ||
        emp.email.toLowerCase().includes(term.toLowerCase()) ||
        emp.role.toLowerCase().includes(term.toLowerCase()),
    );
  }

  // Filter by departments
  filterByDepartments(departments) {
    if (!departments.length) return this.employees;

    return this.employees.filter((emp) => departments.includes(emp.department));
  }

  // Pagination for the dataset
  paginate(data, page = 1, limit = 10) {
    const start = (page - 1) * limit;
    const end = start + limit;
    return data.slice(start, end);
  }

  // To get departments
  getDepartments() {
    const depts = this.employees.map((emp) => emp.department);

    return [...new Set(depts)];
  }
}
