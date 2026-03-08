import { Student } from "../types";

export function exportToCSV(student: Student) {
  const headers = ["Field", "Value"];
  const rows = [
    ["Name", student.name],
    ["Grade", student.grade],
    ["Email", student.email],
    ["GPA", student.gpa.toString()],
    ["Attendance", `${student.attendance}%`],
    ["Performance", student.performance],
    ["Skills", student.skills.join("; ")],
    ["", ""],
    ["Projects", ""],
    ["Title", "Grade", "Date", "Description"],
    ...student.projects.map(p => [p.title, p.grade, p.date, p.description])
  ];

  const csvContent = [
    headers.join(","),
    ...rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(","))
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", `${student.name.replace(/\s+/g, "_")}_Portfolio.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
