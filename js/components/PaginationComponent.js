export default class PaginationComponent {
  constructor(containerId, onPageChange) {
    this.container = document.getElementById(containerId);

    this.onPageChange = onPageChange;

    this.currentPage = 1;
    this.pageSize = 10;
    this.totalItems = 0;
  }

  setData(totalItems, pageSize = 10) {
    this.totalItems = totalItems;
    this.pageSize = pageSize;
    this.totalPages = Math.ceil(totalItems / pageSize);
  }

  render() {
    if (this.totalPages <= 1) {
      this.container.innerHTML = "";
      return;
    }

    let buttons = "";

    for (let i = 1; i <= this.totalPages; i++) {
      buttons += `
    <button 
      data-page="${i}"
      class="page-btn ${i === this.currentPage ? "active" : ""}"
    >
      ${i}
    </button>
  `;
    }

    this.container.innerHTML = `
  <div class="pagination">
    ${buttons}
  </div>
`;

    this.attachEvents();
  }

  attachEvents() {
    const buttons = this.container.querySelectorAll(".page-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const page = Number(e.target.dataset.page);

        this.currentPage = page;

        this.onPageChange(page);

        this.render();
      });
    });
  }
}
