import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Download } from "lucide-react";
import { Student } from "../types";

interface PortfolioExportProps {
  student: Student;
  aiSummary?: string;
  elementId: string;
}

export default function PortfolioExport({ student, aiSummary, elementId }: PortfolioExportProps) {
  const exportToPDF = async () => {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${student.name.replace(/\s+/g, "_")}_Portfolio.pdf`);
    } catch (error) {
      console.error("PDF Export Error:", error);
    }
  };

  return (
    <button
      onClick={exportToPDF}
      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm font-medium"
    >
      <Download size={16} />
      Export Portfolio
    </button>
  );
}
