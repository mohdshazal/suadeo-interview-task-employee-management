export default class EmployeeModal {
  constructor() {
    this.modal = document.getElementById("employeeModal");
    this.openBtn = document.getElementById("addEmployeeBtn");
    this.closeBtn = document.getElementById("closeModal");
    this.cancelBtn = document.getElementById("cancelModal");

    this.attachEvents();
  }

  open() {
    this.modal.style.display = "flex";
  }

  close() {
    this.modal.style.display = "none";
  }

  attachEvents() {
    // Open modal
    this.openBtn.addEventListener("click", () => {
      this.open();
    });

    // Close buttons
    this.closeBtn.addEventListener("click", () => {
      this.close();
    });

    this.cancelBtn.addEventListener("click", () => {
      this.close();
    });

    // Close when clicking outside modal
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });
  }
}
