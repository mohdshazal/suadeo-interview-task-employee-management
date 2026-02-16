export function exportJSON(data, fileName = "employees.json") {
  const jsonString = JSON.stringify(data, null, 2);

  const blob = new Blob([jsonString], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();

  URL.revokeObjectURL(url);
}

export function exportCSV(data, fileName = "employees.csv") {
  if (!data.length) return;

  const headers = ["ID", "Name", "Email", "Department", "Role"];

  const rows = data.map((emp) => [
    emp.id,
    emp.fullName,
    emp.email,
    emp.department,
    emp.role,
  ]);

  const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();

  URL.revokeObjectURL(url);
}
