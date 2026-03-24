import type { CVData } from "./cvTypes";

function escapeLatex(str: string): string {
  return str
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/&/g, "\\&")
    .replace(/%/g, "\\%")
    .replace(/\$/g, "\\$")
    .replace(/#/g, "\\#")
    .replace(/_/g, "\\_")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}");
}

function e(str: string): string {
  return escapeLatex(str);
}

export function generateOnePageLatex(data: CVData): string {
  const lines: string[] = [];
  const p = (s: string) => lines.push(s);

  p(`% --------------------------------------------------------`);
  p(`% LaTeX Resume Template — 1 Page CV`);
  p(`% --------------------------------------------------------`);
  p(`\\documentclass[a4paper,10pt]{article}`);
  p(`\\usepackage[left=0.7in,right=0.7in,top=0.6in,bottom=0.6in]{geometry}`);
  p(`\\usepackage{graphicx}`);
  p(`\\usepackage{array}`);
  p(`\\usepackage{booktabs}`);
  p(`\\usepackage{titlesec}`);
  p(`\\usepackage{enumitem}`);
  p(`\\usepackage[hidelinks]{hyperref}`);
  p(`\\usepackage{multicol}`);
  p(`\\usepackage{needspace}`);
  p(``);
  p(`\\newcommand{\\startSection}[1]{%`);
  p(`  \\needspace{5\\baselineskip}%`);
  p(`  \\section*{#1}%`);
  p(`}`);
  p(``);
  p(`\\titleformat{\\section}{\\large\\bfseries}{}{0em}{}[\\titlerule]`);
  p(``);
  p(`\\setlength{\\parindent}{0pt}`);
  p(`\\setlength{\\tabcolsep}{6pt}`);
  p(`\\setlist{nosep}`);
  p(``);
  p(`\\begin{document}`);
  p(``);

  // Header
  p(`% -------- HEADER WITH LOGO AND DETAILS --------`);
  p(`\\begin{minipage}{0.18\\textwidth}`);
  p(`    \\includegraphics[width=2.2cm]{college_logo.png}`);
  p(`\\end{minipage}`);
  p(`\\hfill`);
  p(`\\begin{minipage}{0.38\\textwidth}`);
  p(`\\raggedright`);
  p(`{\\Large \\textbf{${e(data.name)}}}\\\\`);
  p(`\\textbf{${e(data.ugYear)}}\\\\`);
  p(`\\textbf{${e(data.college)}}\\\\`);
  p(`\\textbf{D.O.B : ${e(data.dob)}}\\\\`);
  p(`\\textbf{Email ID : \\href{mailto:${data.email}}{${e(data.email)}}}`);
  p(`\\end{minipage}`);
  p(`\\hfill`);
  p(`\\begin{minipage}{0.38\\textwidth}`);
  p(`\\raggedright`);
  p(`\\textbf{Enrollment No.: ${e(data.enrollmentNo)}}\\\\`);
  p(`\\textbf{Department : ${e(data.department)}}\\\\`);
  p(`\\textbf{Gender : ${e(data.gender)}}\\\\`);
  p(`\\textbf{Specialization : ${e(data.specialization)}}\\\\`);
  p(`\\textbf{Mobile \\# : ${e(data.mobile)}}`);
  p(`\\end{minipage}`);
  p(``);
  p(`\\vspace{10pt}`);
  p(``);

  // Education
  p(`\\startSection{Education}`);
  p(``);
  p(`\\noindent`);
  p(`\\parbox[t]{3.2cm}{\\raggedright \\textbf{Degree / Certificate}} \\hfill`);
  p(`\\parbox[t]{3.2cm}{\\raggedright \\textbf{University / Board}} \\hfill`);
  p(`\\parbox[t]{4.5cm}{\\raggedright \\textbf{Institute / School}} \\hfill`);
  p(`\\parbox[t]{2.6cm}{\\raggedright \\textbf{Year of Passing}} \\hfill`);
  p(`\\parbox[t]{2.5cm}{\\raggedright \\textbf{CGPA / Percentage}}`);
  p(``);
  p(`\\noindent\\hrulefill`);

  for (const edu of data.education) {
    p(``);
    p(`\\noindent`);
    p(`\\parbox[t]{3.2cm}{${e(edu.degree)}} \\hfill`);
    p(`\\parbox[t]{3.2cm}{${e(edu.university)}} \\hfill`);
    p(`\\parbox[t]{4.5cm}{${e(edu.institute)}} \\hfill`);
    p(`\\parbox[t]{2.6cm}{${e(edu.year)}} \\hfill`);
    p(`\\parbox[t]{2.5cm}{${e(edu.score)}}`);
    p(``);
    p(`\\noindent\\hrulefill`);
  }
  p(`\\vspace{6pt}`);
  p(``);

  // Achievements
  p(`\\startSection{Scholastic Achievements}`);
  p(`\\begin{itemize}`);
  for (const a of data.achievements) {
    p(`    \\item ${e(a)}`);
  }
  p(`\\end{itemize}`);
  p(``);

  // Experience
  p(`\\startSection{Work Experience}`);
  for (const exp of data.experience) {
    p(``);
    p(`\\textbf{${e(exp.company)}} \\hfill ${e(exp.duration)}`);
    if (exp.role) p(`\\\\\\textit{${e(exp.role)}}`);
    p(`\\begin{itemize}`);
    for (const pt of exp.points) {
      p(`    \\item ${e(pt)}`);
    }
    p(`\\end{itemize}`);
  }
  p(``);

  // Projects
  p(`\\section*{Projects}`);
  p(`\\newlength{\\projtext}`);
  p(`\\setlength{\\projtext}{0.72\\textwidth}`);
  p(``);
  for (const proj of data.projects) {
    p(`\\noindent`);
    p(`\\textbf{${e(proj.title)}} \\hfill \\text{${e(proj.date)}}`);
    p(``);
    p(`\\begin{itemize}`);
    for (const pt of proj.points) {
      p(`\\item \\parbox[t]{\\projtext}{\\raggedright`);
      p(`${e(pt)}}`);
    }
    p(`\\end{itemize}`);
    p(`\\vspace{6pt}`);
    p(``);
  }

  // Skills
  p(`\\startSection{Platforms Worked}`);
  p(``);
  p(`\\begin{itemize}`);
  p(`    \\item \\textbf{Operating Systems} : ${e(data.skills.os)}`);
  p(`    \\item \\textbf{Programming Skills} : ${e(data.skills.programming)}`);
  p(`    \\item \\textbf{Web Designing} : ${e(data.skills.web)}`);
  p(`    \\item \\textbf{Software Skills} : ${e(data.skills.software)}`);
  p(`\\end{itemize}`);
  p(``);
  p(`\\vspace{6pt}`);
  p(``);

  // Courses
  p(`\\startSection{Courses Undertaken}`);
  p(``);
  p(`\\noindent`);
  p(`\\begin{tabular}{p{0.48\\textwidth} p{0.48\\textwidth}}`);
  p(``);
  p(`\\hspace{1.2cm}\\textbf{Core} &`);
  p(`\\hspace{1.2cm}\\textbf{Breadth} \\\\`);
  p(``);
  p(`\\begin{itemize}`);
  for (const c of data.coreCourses) p(`    \\item ${e(c)}`);
  p(`\\end{itemize}`);
  p(`&`);
  p(`\\begin{itemize}`);
  for (const c of data.breadthCourses) p(`    \\item ${e(c)}`);
  p(`\\end{itemize}`);
  p(`\\\\`);
  p(``);
  p(`\\end{tabular}`);
  p(``);
  p(`\\vspace{6pt}`);
  p(``);

  // Positions
  p(`\\startSection{Positions of Responsibility}`);
  for (const pos of data.positions) {
    p(``);
    p(`\\textbf{${e(pos.title)}} \\hfill ${e(pos.duration)}`);
    p(``);
    p(`\\begin{itemize}`);
    for (const pt of pos.points) p(`    \\item ${e(pt)}`);
    p(`\\end{itemize}`);
  }
  p(``);

  // Extracurricular
  p(`\\startSection{Extracurricular Activities}`);
  for (const act of data.extracurricular) {
    p(``);
    p(`\\textbf{${e(act.title)}} \\hfill ${e(act.duration)}`);
    p(``);
    p(`\\begin{itemize}`);
    for (const pt of act.points) p(`    \\item ${e(pt)}`);
    p(`\\end{itemize}`);
  }
  p(``);
  p(`\\end{document}`);

  return lines.join("\n");
}

export function generateTwoPageLatex(data: CVData): string {
  // Same structure but with career objective and certifications sections
  const lines: string[] = [];
  const p = (s: string) => lines.push(s);

  p(`% --------------------------------------------------------`);
  p(`% LaTeX Resume Template — 2 Page CV`);
  p(`% --------------------------------------------------------`);
  p(`\\documentclass[a4paper,10pt]{article}`);
  p(`\\usepackage[left=0.7in,right=0.7in,top=0.6in,bottom=0.6in]{geometry}`);
  p(`\\usepackage{graphicx}`);
  p(`\\usepackage{array}`);
  p(`\\usepackage{booktabs}`);
  p(`\\usepackage{titlesec}`);
  p(`\\usepackage{enumitem}`);
  p(`\\usepackage[hidelinks]{hyperref}`);
  p(`\\usepackage{multicol}`);
  p(`\\usepackage{needspace}`);
  p(``);
  p(`\\newcommand{\\startSection}[1]{%`);
  p(`  \\needspace{5\\baselineskip}%`);
  p(`  \\section*{#1}%`);
  p(`}`);
  p(``);
  p(`\\titleformat{\\section}{\\large\\bfseries}{}{0em}{}[\\titlerule]`);
  p(``);
  p(`\\setlength{\\parindent}{0pt}`);
  p(`\\setlength{\\tabcolsep}{6pt}`);
  p(`\\setlist{nosep}`);
  p(``);
  p(`\\begin{document}`);
  p(``);

  // Header (same)
  p(`% -------- HEADER WITH LOGO AND DETAILS --------`);
  p(`\\begin{minipage}{0.18\\textwidth}`);
  p(`    \\includegraphics[width=2.2cm]{college_logo.png}`);
  p(`\\end{minipage}`);
  p(`\\hfill`);
  p(`\\begin{minipage}{0.38\\textwidth}`);
  p(`\\raggedright`);
  p(`{\\Large \\textbf{${e(data.name)}}}\\\\`);
  p(`\\textbf{${e(data.ugYear)}}\\\\`);
  p(`\\textbf{${e(data.college)}}\\\\`);
  p(`\\textbf{D.O.B : ${e(data.dob)}}\\\\`);
  p(`\\textbf{Email ID : \\href{mailto:${data.email}}{${e(data.email)}}}`);
  p(`\\end{minipage}`);
  p(`\\hfill`);
  p(`\\begin{minipage}{0.38\\textwidth}`);
  p(`\\raggedright`);
  p(`\\textbf{Enrollment No.: ${e(data.enrollmentNo)}}\\\\`);
  p(`\\textbf{Department : ${e(data.department)}}\\\\`);
  p(`\\textbf{Gender : ${e(data.gender)}}\\\\`);
  p(`\\textbf{Specialization : ${e(data.specialization)}}\\\\`);
  p(`\\textbf{Mobile \\# : ${e(data.mobile)}}`);
  p(`\\end{minipage}`);
  p(``);
  p(`\\vspace{10pt}`);
  p(``);

  // Career Objective
  p(`\\startSection{Career Objective}`);
  p(``);
  p(`A motivated and detail-oriented undergraduate student seeking opportunities to apply technical skills in software development, data analysis, and problem-solving. Passionate about learning new technologies and contributing to impactful projects.`);
  p(``);
  p(`\\vspace{6pt}`);
  p(``);

  // Education
  p(`\\startSection{Education}`);
  p(``);
  p(`\\noindent`);
  p(`\\parbox[t]{3.2cm}{\\raggedright \\textbf{Degree / Certificate}} \\hfill`);
  p(`\\parbox[t]{3.2cm}{\\raggedright \\textbf{University / Board}} \\hfill`);
  p(`\\parbox[t]{4.5cm}{\\raggedright \\textbf{Institute / School}} \\hfill`);
  p(`\\parbox[t]{2.6cm}{\\raggedright \\textbf{Year of Passing}} \\hfill`);
  p(`\\parbox[t]{2.5cm}{\\raggedright \\textbf{CGPA / Percentage}}`);
  p(``);
  p(`\\noindent\\hrulefill`);

  for (const edu of data.education) {
    p(``);
    p(`\\noindent`);
    p(`\\parbox[t]{3.2cm}{${e(edu.degree)}} \\hfill`);
    p(`\\parbox[t]{3.2cm}{${e(edu.university)}} \\hfill`);
    p(`\\parbox[t]{4.5cm}{${e(edu.institute)}} \\hfill`);
    p(`\\parbox[t]{2.6cm}{${e(edu.year)}} \\hfill`);
    p(`\\parbox[t]{2.5cm}{${e(edu.score)}}`);
    p(``);
    p(`\\noindent\\hrulefill`);
  }
  p(`\\vspace{6pt}`);
  p(``);

  // Achievements
  p(`\\startSection{Scholastic Achievements}`);
  p(`\\begin{itemize}`);
  for (const a of data.achievements) p(`    \\item ${e(a)}`);
  p(`\\end{itemize}`);
  p(``);

  // Experience
  p(`\\startSection{Work Experience}`);
  for (const exp of data.experience) {
    p(``);
    p(`\\textbf{${e(exp.company)}} \\hfill ${e(exp.duration)}`);
    if (exp.role) p(`\\\\\\textit{${e(exp.role)}}`);
    p(`\\begin{itemize}`);
    for (const pt of exp.points) p(`    \\item ${e(pt)}`);
    p(`\\end{itemize}`);
    p(`\\vspace{4pt}`);
  }
  p(``);

  // Projects
  p(`\\section*{Projects}`);
  p(`\\newlength{\\projtext}`);
  p(`\\setlength{\\projtext}{0.72\\textwidth}`);
  p(``);
  for (const proj of data.projects) {
    p(`\\noindent`);
    p(`\\textbf{${e(proj.title)}} \\hfill \\text{${e(proj.date)}}`);
    p(``);
    p(`\\begin{itemize}`);
    for (const pt of proj.points) {
      p(`\\item \\parbox[t]{\\projtext}{\\raggedright`);
      p(`${e(pt)}}`);
    }
    p(`\\end{itemize}`);
    p(`\\vspace{6pt}`);
    p(``);
  }

  // Skills
  p(`\\startSection{Technical Skills}`);
  p(``);
  p(`\\begin{itemize}`);
  p(`    \\item \\textbf{Operating Systems} : ${e(data.skills.os)}`);
  p(`    \\item \\textbf{Programming Languages} : ${e(data.skills.programming)}`);
  p(`    \\item \\textbf{Web Technologies} : ${e(data.skills.web)}`);
  p(`    \\item \\textbf{Tools \\& Software} : ${e(data.skills.software)}`);
  p(`\\end{itemize}`);
  p(``);
  p(`\\vspace{6pt}`);
  p(``);

  // Courses
  p(`\\startSection{Courses Undertaken}`);
  p(``);
  p(`\\noindent`);
  p(`\\begin{tabular}{p{0.48\\textwidth} p{0.48\\textwidth}}`);
  p(``);
  p(`\\hspace{1.2cm}\\textbf{Core} &`);
  p(`\\hspace{1.2cm}\\textbf{Breadth / Electives} \\\\`);
  p(``);
  p(`\\begin{itemize}`);
  for (const c of data.coreCourses) p(`    \\item ${e(c)}`);
  p(`\\end{itemize}`);
  p(`&`);
  p(`\\begin{itemize}`);
  for (const c of data.breadthCourses) p(`    \\item ${e(c)}`);
  p(`\\end{itemize}`);
  p(`\\\\`);
  p(``);
  p(`\\end{tabular}`);
  p(``);
  p(`\\vspace{6pt}`);
  p(``);

  // Certifications
  p(`\\startSection{Certifications}`);
  p(`\\begin{itemize}`);
  p(`    \\item AWS Cloud Practitioner — Amazon Web Services, 2024`);
  p(`    \\item Google Data Analytics Professional Certificate — Coursera, 2024`);
  p(`    \\item Full Stack Web Development — Udemy, 2023`);
  p(`    \\item Python for Data Science — IBM, 2023`);
  p(`\\end{itemize}`);
  p(``);
  p(`\\vspace{6pt}`);
  p(``);

  // Positions
  p(`\\startSection{Positions of Responsibility}`);
  for (const pos of data.positions) {
    p(``);
    p(`\\textbf{${e(pos.title)}} \\hfill ${e(pos.duration)}`);
    p(`\\begin{itemize}`);
    for (const pt of pos.points) p(`    \\item ${e(pt)}`);
    p(`\\end{itemize}`);
    p(`\\vspace{4pt}`);
  }
  p(``);

  // Extracurricular
  p(`\\startSection{Extracurricular Activities}`);
  for (const act of data.extracurricular) {
    p(``);
    p(`\\textbf{${e(act.title)}} \\hfill ${e(act.duration)}`);
    p(`\\begin{itemize}`);
    for (const pt of act.points) p(`    \\item ${e(pt)}`);
    p(`\\end{itemize}`);
    p(`\\vspace{4pt}`);
  }
  p(``);

  // References
  p(`\\startSection{References}`);
  p(``);
  p(`Available upon request.`);
  p(``);
  p(`\\end{document}`);

  return lines.join("\n");
}
