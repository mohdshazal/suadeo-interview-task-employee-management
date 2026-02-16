import DataService from "./services/DataService.js";
import TableComponent from "./components/TableComponent.js";
import SearchComponent from "./components/SearchComponent.js";
import PaginationComponent from "./components/PaginationComponent.js";
import FilterComponent from "./components/FilterComponent.js";
import { exportCSV, exportJSON } from "./utils/helpers.js";
import EmployeeModal from "./components/EmployeeModal.js";
import DeleteModal from "./components/DeleteModal.js";

class App {
  constructor() {
    this.dataService = new DataService();

    this.table = new TableComponent("table");

    this.search = new SearchComponent("search", this.handleSearch.bind(this));

    this.pagination = new PaginationComponent(
      "pagination",
      this.handlePageChange.bind(this),
    );

    this.filter = new FilterComponent("filters", this.handleFilter.bind(this));

    this.employeeModal = new EmployeeModal();

    this.deleteModal = new DeleteModal(this.handleDeleteConfirm.bind(this));

    document.addEventListener("employee:delete", (e) => {
      const { id } = e.detail;

      this.deleteModal.open(id);
    });

    this.currentData = [];
    this.searchTerm = "";
    this.selectedDepartments = [];
  }

  async init() {
    const employees = await this.dataService.loadEmployees();

    this.allEmployees = employees;
    this.currentData = employees;

    this.search.render();

    // Rendering filters
    const departments = this.dataService.collection.getDepartments();

    this.filter.render(departments);

    this.setupPagination(employees);

    this.renderTable();

    this.setupExport();
  }

  applyFilters() {
    let data = [...this.allEmployees];

    // Search
    if (this.searchTerm) {
      data = this.dataService.collection.search(this.searchTerm);
    }

    // Department filter
    if (this.selectedDepartments.length) {
      data = data.filter((emp) =>
        this.selectedDepartments.includes(emp.department),
      );
    }

    this.currentData = data;

    this.setupPagination(data);
    this.renderTable();
  }

  renderTable() {
    const paginated = this.dataService.collection.paginate(
      this.currentData,
      this.pagination.currentPage,
      this.pagination.pageSize,
    );

    this.table.render(paginated);
  }

  setupPagination(data) {
    this.pagination.setData(data.length, 10);

    this.pagination.currentPage = 1;
    this.pagination.render();
  }

  handleSearch(term) {
    this.searchTerm = term;
    this.applyFilters();
  }

  handleFilter(departments) {
    this.selectedDepartments = departments;

    this.applyFilters();
  }

  handlePageChange(page) {
    this.pagination.currentPage = page;

    this.renderTable();
  }

  setupExport() {
    document.getElementById("exportCSV").addEventListener("click", () => {
      exportCSV(this.currentData);
    });

    document.getElementById("exportJSON").addEventListener("click", () => {
      exportJSON(this.currentData);
    });
  }

  handleDeleteConfirm(id) {
    this.allEmployees = this.allEmployees.filter((emp) => emp.id != id);

    this.applyFilters();
  }
}

new App().init();
