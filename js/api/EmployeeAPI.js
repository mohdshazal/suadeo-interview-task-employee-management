export default class EmployeeAPI {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async fetchEmployees() {
    const res = await fetch(this.baseURL);
    return res.json();
  }
}
