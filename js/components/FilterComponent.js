export default class FilterComponent {
  constructor(containerId, onFilter) {
    this.container = document.getElementById(containerId);

    this.onFilter = onFilter;
    this.selected = [];
    this.isOpen = false;
  }

  render(departments) {
    const options = departments
      .map(
        (dept) => `
        <label class="dropdown-item">          
            <span>${dept}</span>         
            <input 
                type="checkbox" 
                value="${dept}"
            />
        </label>
      `,
      )
      .join("");

    this.container.innerHTML = `
  <div class="dropdown">
    
    <button 
      class="dropdown-toggle"
      id="deptToggle"
    >
      Filter Departments ▼
    </button>

    <div 
      class="dropdown-menu"
      id="deptMenu"
    >
      ${options}
    </div>

  </div>
`;

    this.attachEvents();
  }

  attachEvents() {
    const toggle = document.getElementById("deptToggle");

    const menu = document.getElementById("deptMenu");

    // Toggle dropdown
    toggle.addEventListener("click", () => {
      this.isOpen = !this.isOpen;

      menu.style.display = this.isOpen ? "block" : "none";
    });

    // Checkbox changes
    const inputs = menu.querySelectorAll("input[type='checkbox']");

    inputs.forEach((input) => {
      input.addEventListener("change", () => {
        this.selected = Array.from(inputs)
          .filter((i) => i.checked)
          .map((i) => i.value);

        this.onFilter(this.selected);
      });
    });

    // Close if clicked outside
    document.addEventListener("click", (e) => {
      if (!this.container.contains(e.target)) {
        menu.style.display = "none";
        this.isOpen = false;
      }
    });
  }
}
