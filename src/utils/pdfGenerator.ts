import { jsPDF } from "jspdf";
import { CareerReport } from "../types";

export function generateCareerBlueprintPDF(report: CareerReport, studentProfile: any) {
  // Create an A4 sized document (210mm x 297mm)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  
  let y = 20;

  // Helper to add a top header/footer to all pages (except first maybe, but let's do a compact clean style)
  const addDivider = (colorHex = "#e2e8f0") => {
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 8;
  };

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - margin) {
      doc.addPage();
      y = 20;
      // Add Page Header
      doc.setFont("Helvetica", "oblique");
      doc.setFontSize(8);
      doc.setTextColor(156, 163, 175);
      doc.text("Career GPS AI — Personalized Student Blueprint", margin, y);
      doc.text("Confidential Report", pageWidth - margin - 30, y);
      y += 5;
      doc.line(margin, y, pageWidth - margin, y);
      y += 10;
    }
  };

  // --- PAGE 1: TITLE & CAREER DNA ---
  // Large Title Banner
  doc.setFillColor(124, 58, 237); // Primary purple
  doc.rect(margin, y, contentWidth, 24, "F");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text("CAREER GPS AI BLUEPRINT", margin + 8, y + 10);
  
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Personalized Future Compass for Indian Students", margin + 8, y + 16);
  y += 34;

  // Student details block
  doc.setFillColor(248, 250, 252);
  doc.rect(margin, y, contentWidth, 28, "F");
  
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text("STUDENT PROFILE", margin + 5, y + 7);
  
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105); // slate-600
  doc.text(`Current Education: ${studentProfile.currentClass || "N/A"} (${studentProfile.stream || "N/A"})`, margin + 5, y + 13);
  doc.text(`Areas of Interest: ${Array.isArray(studentProfile.areasOfInterest) ? studentProfile.areasOfInterest.join(", ") : studentProfile.areasOfInterest}`, margin + 5, y + 19);
  doc.text(`Future Goal Target: ${studentProfile.futureGoal || "N/A"} | Energy Recharge: ${studentProfile.personalityType || "N/A"}`, margin + 5, y + 24);
  y += 38;

  // Career DNA
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217); // purple-700
  doc.text("YOUR CAREER DNA ARCHETYPE", margin, y);
  y += 6;

  doc.setFillColor(245, 243, 255); // primary-50
  doc.setDrawColor(221, 214, 254);
  doc.rect(margin, y, contentWidth, 25, "FD");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(91, 33, 182);
  doc.text(`The ${report.careerDNA || "Professional"}`, margin + 6, y + 8);

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const dnaTextSplitted = doc.splitTextToSize(report.dnaDescription || "", contentWidth - 12);
  doc.text(dnaTextSplitted, margin + 6, y + 15);
  y += 34;

  // Personality Analysis
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217);
  doc.text("PERSONALITY & OPERATING DYNAMICS", margin, y);
  y += 6;

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  
  doc.text("• strengths:", margin, y);
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const strengthsText = report.personalityInsights.strengths.join(", ");
  const splitStrengths = doc.splitTextToSize(strengthsText, contentWidth - 10);
  doc.text(splitStrengths, margin + 5, y + 5);
  y += 12 + (splitStrengths.length * 3);

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text("• Development Areas (Weaknesses):", margin, y);
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const weaknessesText = report.personalityInsights.weaknesses.join(", ");
  const splitWeaknesses = doc.splitTextToSize(weaknessesText, contentWidth - 10);
  doc.text(splitWeaknesses, margin + 5, y + 5);
  y += 12 + (splitWeaknesses.length * 3);

  // Styles block
  doc.setFillColor(248, 250, 252);
  doc.rect(margin, y, contentWidth, 28, "F");
  
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text("Learning Style:", margin + 5, y + 7);
  doc.text("Work Style:", margin + 5, y + 14);
  doc.text("Team Communication:", margin + 5, y + 21);

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(report.personalityInsights.learningStyle, margin + 42, y + 7);
  doc.text(report.personalityInsights.workStyle, margin + 42, y + 14);
  doc.text(report.personalityInsights.communicationStyle, margin + 42, y + 21);
  y += 38;

  // --- PAGE 2: TOP RECOMMENDATIONS & SALARY ---
  doc.addPage();
  y = 20;

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217);
  doc.text("TOP 5 SUITABLE CAREER RECOMMENDATIONS", margin, y);
  y += 8;

  // Loop through careers
  report.careers.slice(0, 5).forEach((career, idx) => {
    checkPageBreak(38);
    
    // Draw career card bounding rectangle
    doc.setFillColor(253, 251, 255);
    doc.setDrawColor(243, 232, 255);
    doc.rect(margin, y, contentWidth, 32, "FD");

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(124, 58, 237);
    doc.text(`${idx + 1}. ${career.name} — Match: ${career.matchPercentage}%`, margin + 5, y + 6);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    
    const splitFits = doc.splitTextToSize(`Why it fits: ${career.whyItFits}`, contentWidth - 10);
    doc.text(splitFits, margin + 5, y + 12);
    
    doc.setFont("Helvetica", "bold");
    doc.text("Future Demand:", margin + 5, y + 25);
    doc.setFont("Helvetica", "normal");
    doc.text(career.futureDemand, margin + 28, y + 25);

    doc.setFont("Helvetica", "bold");
    doc.text("AI Automation Risk:", margin + 48, y + 25);
    doc.setFont("Helvetica", "normal");
    doc.text(career.aiAutomationRisk, margin + 77, y + 25);

    doc.setFont("Helvetica", "bold");
    doc.text("Growth Potential:", margin + 112, y + 25);
    doc.setFont("Helvetica", "normal");
    doc.text(career.growthPotential, margin + 138, y + 25);

    y += 36;
  });

  // Future Demand Analysis
  checkPageBreak(40);
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217);
  doc.text("FUTURE DEMAND & SECTOR ANALYSIS", margin, y);
  y += 6;

  doc.setFillColor(240, 253, 250); // teal-50
  doc.setDrawColor(204, 251, 241);
  doc.rect(margin, y, contentWidth, 24, "FD");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(13, 148, 136); // teal-600
  doc.text(`Sector Demand Level: ${report.futureDemand?.level || "Very High"}`, margin + 6, y + 7);

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const demandExplained = doc.splitTextToSize(report.futureDemand?.explanation || "", contentWidth - 12);
  doc.text(demandExplained, margin + 6, y + 14);
  y += 32;

  // Salary Projection
  checkPageBreak(45);
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217);
  doc.text("ESTIMATED SALARY PROGRESSION IN INDIA (LPA)", margin, y);
  y += 6;

  doc.setFillColor(248, 250, 252);
  doc.rect(margin, y, contentWidth, 24, "F");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text("AGE 21 (Entry Level)", margin + 8, y + 7);
  doc.text("AGE 25 (Mid Level)", margin + 65, y + 7);
  doc.text("AGE 30 (Lead Level)", margin + 120, y + 7);

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(report.salaryProjection.age21, margin + 8, y + 15);
  doc.text(report.salaryProjection.age25, margin + 65, y + 15);
  doc.text(report.salaryProjection.age30, margin + 120, y + 15);
  y += 34;

  // --- PAGE 3: TIMELINE & ACTION PLAN ---
  doc.addPage();
  y = 20;

  // Roadmap Title
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217);
  doc.text("CAREER ROADMAP TIMELINE", margin, y);
  y += 8;

  const steps = [
    report.roadmap.currentStage,
    report.roadmap.skillDevelopment,
    report.roadmap.projects,
    report.roadmap.internships,
    report.roadmap.educationPath,
    report.roadmap.professionalGrowth,
    report.roadmap.advancedOpportunities
  ];

  steps.forEach((step, index) => {
    if (!step) return;
    checkPageBreak(32);

    // Timeline Line Indicator bullet details
    doc.setFillColor(124, 58, 237);
    doc.circle(margin + 4, y + 2.5, 2.5, "F");

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(step.title, margin + 10, y + 4);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(`Stage: ${step.stage}`, margin + 10, y + 9);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    const splitDesc = doc.splitTextToSize(step.description, contentWidth - 15);
    doc.text(splitDesc, margin + 10, y + 14);

    y += 18 + (splitDesc.length * 3.5);
  });

  // Action plan
  checkPageBreak(50);
  y += 5;
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217);
  doc.text("YOUR 30-DAY ACTION PLAN", margin, y);
  y += 8;

  // 1. Immediate Actions
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text("Immediate Target List (Next 5 Days):", margin, y);
  y += 5;

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  report.actionPlan.immediateActions.slice(0, 5).forEach((action, idx) => {
    checkPageBreak(8);
    doc.text(`[ ]  ${idx + 1}. ${action}`, margin + 4, y);
    y += 6;
  });

  y += 4;
  checkPageBreak(30);

  // 2. Learning and Task lists
  doc.setFillColor(248, 250, 252);
  doc.rect(margin, y, contentWidth, 34, "F");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text("Skill-Building Targets:", margin + 5, y + 6);
  doc.text("Practical Experiments:", margin + 95, y + 6);

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  
  report.actionPlan.skillBuildingActivities.slice(0, 3).forEach((act, idx) => {
    const textSplit = doc.splitTextToSize(`• ${act}`, 80);
    doc.text(textSplit, margin + 5, y + 12 + (idx * 7));
  });

  report.actionPlan.practicalTasks.slice(0, 3).forEach((task, idx) => {
    const textSplit = doc.splitTextToSize(`• ${task}`, 80);
    doc.text(textSplit, margin + 95, y + 12 + (idx * 7));
  });
  y += 42;

  // --- PAGE 4: HELPFUL RESOURCES ---
  checkPageBreak(55);
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(109, 40, 217);
  doc.text("RECOMMENDED RESOURCES FOR INDIAN STUDENTS", margin, y);
  y += 8;

  const resourceCategories = [
    { title: "Essential Books", items: report.resources.books },
    { title: "Top YouTube Channels", items: report.resources.youtube },
    { title: "Websites & Hubs", items: report.resources.websites },
    { title: "Software & Productivity Tools", items: report.resources.tools },
    { title: "Interactive Communities", items: report.resources.communities },
  ];

  resourceCategories.forEach((cat) => {
    if (!cat.items || cat.items.length === 0) return;
    checkPageBreak(25);

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(cat.title, margin, y);
    y += 5;

    cat.items.slice(0, 2).forEach((item) => {
      checkPageBreak(12);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(124, 58, 237);
      doc.text(item.name, margin + 4, y);
      
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(`— ${item.description}`, margin + 30, y);
      y += 6;
    });

    y += 4;
  });

  // End Confidential text
  checkPageBreak(20);
  y += 5;
  doc.setFont("Helvetica", "oblique");
  doc.setFontSize(9);
  doc.setTextColor(156, 163, 175);
  doc.text("This blueprint was custom generated for you by Career GPS AI leveraging neural model patterns.", margin, y);
  
  // Save PDF
  doc.save("Core_Career_Blueprint.pdf");
}
