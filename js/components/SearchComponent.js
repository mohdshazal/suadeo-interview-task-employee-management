export default class SearchComponent {
  constructor(containerId, onSearch) {
    this.container = document.getElementById(containerId);

    this.onSearch = onSearch;
  }

  render() {
    this.container.innerHTML = `<input
        type="text"
        placeholder="Search by name,email or role..."
        id="employeeSearch"
      />`;

    const input = document.getElementById("employeeSearch");

    input.addEventListener("input", (e) => {
      this.onSearch(e.target.value);
    });
  }
}
