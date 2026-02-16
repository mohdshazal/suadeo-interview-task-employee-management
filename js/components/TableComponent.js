export default class TableComponent {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  render(employees) {
    if (!employees.length) {
      this.container.innerHTML = "<p>No employees found</p>";
      return;
    }

    const rows = employees
      .map(
        (emp) => `
    <tr>
      <td>${emp.id}</td>
      <td>${emp.fullName}</td>
      <td>${emp.email}</td>
      <td>${emp.department}</td>
      <td>${emp.role}</td>
      <td> <button class="delete-btn" data-id="${emp.id}" > Delete </button> </td>
    </tr>
  `,
      )
      .join("");

    this.container.innerHTML = `
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Department</th>
        <th>Role</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>  
`;
    this.attachDeleteEvents();
  }

  attachDeleteEvents() {
    const buttons = this.container.querySelectorAll(".delete-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;

        document.dispatchEvent(
          new CustomEvent("employee:delete", {
            detail: { id },
          }),
        );
      });
    });
  }
}
