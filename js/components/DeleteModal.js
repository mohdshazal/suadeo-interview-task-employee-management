export default class DeleteModal {
  constructor(onConfirm) {
    this.modal = document.getElementById("deleteModal");
    this.closeBtn = document.getElementById("closeDeleteModal");
    this.cancelBtn = document.getElementById("cancelDelete");
    this.confirmBtn = document.getElementById("confirmDelete");

    this.onConfirm = onConfirm;
    this.selectedId = null;

    this.attachEvents();
  }

  open(id) {
    this.selectedId = id;
    this.modal.style.display = "flex";
  }

  close() {
    this.modal.style.display = "none";
    this.selectedId = null;
  }

  attachEvents() {
    this.closeBtn.addEventListener("click", () => this.close());
    this.cancelBtn.addEventListener("click", () => this.close());

    this.confirmBtn.addEventListener("click", () => {
      if (this.selectedId) {
        this.onConfirm(this.selectedId);
      }
      this.close();
    });

    // Outside click
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });
  }
}
