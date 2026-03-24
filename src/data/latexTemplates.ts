export const onePageTemplate = `% --------------------------------------------------------
% LaTeX Resume Template — 1 Page CV
% --------------------------------------------------------
\\documentclass[a4paper,10pt]{article}
\\usepackage[left=0.7in,right=0.7in,top=0.6in,bottom=0.6in]{geometry}
\\usepackage{graphicx}
\\usepackage{array}
\\usepackage{booktabs}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{multicol}
\\usepackage{needspace}

\\newcommand{\\startSection}[1]{%
  \\needspace{5\\baselineskip}%
  \\section*{#1}%
}

\\titleformat{\\section}{\\large\\bfseries}{}{0em}{}[\\titlerule]

\\setlength{\\parindent}{0pt}
\\setlength{\\tabcolsep}{6pt}
\\setlist{nosep}

\\begin{document}

% -------- HEADER WITH LOGO AND DETAILS --------
\\begin{minipage}{0.18\\textwidth}
    \\includegraphics[width=2.2cm]{college_logo.png}
\\end{minipage}
\\hfill
\\begin{minipage}{0.38\\textwidth}
\\raggedright
{\\Large \\textbf{Your Name Here}}\\\\
\\textbf{UG 3rd Year}\\\\
\\textbf{Your College, City}\\\\
\\textbf{D.O.B : YYYY-MM-DD}\\\\
\\textbf{Email ID : \\href{mailto:your.email@example.com}{your.email@example.com}}
\\end{minipage}
\\hfill
\\begin{minipage}{0.38\\textwidth}
\\raggedright
\\textbf{Enrollment No.: ENROLLMENT\\_NO}\\\\
\\textbf{Department : Your Department}\\\\
\\textbf{Gender : Your Gender}\\\\
\\textbf{Specialization : Your Specialization}\\\\
\\textbf{Mobile \\# : +91 XXXXXXXXXX}
\\end{minipage}

\\vspace{10pt}


\\startSection{Education}

\\noindent
\\parbox[t]{3.2cm}{\\raggedright \\textbf{Degree / Certificate}} \\hfill
\\parbox[t]{3.2cm}{\\raggedright \\textbf{University / Board}} \\hfill
\\parbox[t]{4.5cm}{\\raggedright \\textbf{Institute / School}} \\hfill
\\parbox[t]{2.6cm}{\\raggedright \\textbf{Year of Passing}} \\hfill
\\parbox[t]{2.5cm}{\\raggedright \\textbf{CGPA / Percentage}}

\\noindent\\hrulefill

\\noindent
\\parbox[t]{3.2cm}{Graduation} \\hfill
\\parbox[t]{3.2cm}{University Name} \\hfill
\\parbox[t]{4.5cm}{College Name, City} \\hfill
\\parbox[t]{2.6cm}{2027} \\hfill
\\parbox[t]{2.5cm}{8.0}

\\noindent\\hrulefill

\\noindent
\\parbox[t]{3.2cm}{12th} \\hfill
\\parbox[t]{3.2cm}{CBSE} \\hfill
\\parbox[t]{4.5cm}{School Name, City} \\hfill
\\parbox[t]{2.6cm}{2023} \\hfill
\\parbox[t]{2.5cm}{90.0}

\\noindent\\hrulefill

\\noindent
\\parbox[t]{3.2cm}{10th} \\hfill
\\parbox[t]{3.2cm}{CBSE} \\hfill
\\parbox[t]{4.5cm}{School Name, City} \\hfill
\\parbox[t]{2.6cm}{2021} \\hfill
\\parbox[t]{2.5cm}{92.0}

\\noindent\\hrulefill
\\vspace{6pt}


\\startSection{Scholastic Achievements}
\\begin{itemize}
    \\item Secured top percentile in national-level competitive examination.
    \\item Selected among top teams in a national hackathon.
    \\item Organized a major technical/cultural event in college.
    \\item Active participant in coding competitions and workshops.
\\end{itemize}


\\startSection{Work Experience}

\\textbf{Tech Company Name} \\hfill Month Year – Month Year  
\\begin{itemize}
    \\item Worked on real-world industry projects.
    \\item Collaborated with cross-functional teams.
\\end{itemize}


\\textbf{NGO / Startup Name} \\hfill Month Year – Month Year  
\\begin{itemize}
    \\item Contributed to meaningful social/technical work.
    \\item Gained hands-on practical experience.
\\end{itemize}



\\section*{Projects}
\\newlength{\\projtext}
\\setlength{\\projtext}{0.72\\textwidth}


\\noindent
\\textbf{Data Analytics Project} \\hfill \\text{Jan 2025}

\\begin{itemize}
\\item \\parbox[t]{\\projtext}{\\raggedright
Built an end-to-end data pipeline using cloud technologies.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Processed real-world datasets and visualized insights.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Deployed the project using modern tools.}
\\end{itemize}
\\vspace{6pt}


\\noindent
\\textbf{Web Application} \\hfill \\text{Nov 2024 – Jan 2025}

\\begin{itemize}
\\item \\parbox[t]{\\projtext}{\\raggedright
Developed a full-stack web application.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Used modern frontend and backend frameworks.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Deployed the application on a cloud platform.}
\\end{itemize}
\\vspace{6pt}



\\startSection{Platforms Worked}

\\begin{itemize}
    \\item \\textbf{Operating Systems} : Windows, Linux, macOS
    \\item \\textbf{Programming Skills} : C++, Java, Python, SQL, JavaScript
    \\item \\textbf{Web Designing} : HTML, CSS, React, Node.js, Flask
    \\item \\textbf{Software Skills} : Git, VS Code, Jupyter Notebook, Agile, Jira
\\end{itemize}

\\vspace{6pt}


\\startSection{Courses Undertaken}

\\noindent
\\begin{tabular}{p{0.48\\textwidth} p{0.48\\textwidth}}

\\hspace{1.2cm}\\textbf{Core} &
\\hspace{1.2cm}\\textbf{Breadth} \\\\

\\begin{itemize}
    \\item Data Structures
    \\item Object Oriented Programming
    \\item Computer Networks
    \\item Database Management Systems
    \\item Operating Systems
\\end{itemize}
&
\\begin{itemize}
    \\item Web Development
    \\item Cloud Computing
    \\item Machine Learning
    \\item Software Engineering
    \\item Cyber Security
\\end{itemize}
\\\\

\\end{tabular}

\\vspace{6pt}


\\startSection{Positions of Responsibility}


\\textbf{Technical Coordinator} \\hfill April 2024 – Present

\\begin{itemize}
    \\item Led a team for college technical events.
    \\item Organized workshops and coding competitions.
    \\item Managed technical logistics for fests.
\\end{itemize}



\\startSection{Extracurricular Activities}


\\textbf{Member, Coding Club} \\hfill 2023 – Present

\\begin{itemize}
    \\item Participated in weekly coding contests.
    \\item Helped juniors with problem solving.
\\end{itemize}


\\end{document}`;

export const twoPageTemplate = `% --------------------------------------------------------
% LaTeX Resume Template — 2 Page CV
% --------------------------------------------------------
\\documentclass[a4paper,10pt]{article}
\\usepackage[left=0.7in,right=0.7in,top=0.6in,bottom=0.6in]{geometry}
\\usepackage{graphicx}
\\usepackage{array}
\\usepackage{booktabs}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{multicol}
\\usepackage{needspace}

\\newcommand{\\startSection}[1]{%
  \\needspace{5\\baselineskip}%
  \\section*{#1}%
}

\\titleformat{\\section}{\\large\\bfseries}{}{0em}{}[\\titlerule]

\\setlength{\\parindent}{0pt}
\\setlength{\\tabcolsep}{6pt}
\\setlist{nosep}

\\begin{document}

% -------- HEADER WITH LOGO AND DETAILS --------
\\begin{minipage}{0.18\\textwidth}
    \\includegraphics[width=2.2cm]{college_logo.png}
\\end{minipage}
\\hfill
\\begin{minipage}{0.38\\textwidth}
\\raggedright
{\\Large \\textbf{Your Name Here}}\\\\
\\textbf{UG 3rd Year}\\\\
\\textbf{Your College, City}\\\\
\\textbf{D.O.B : YYYY-MM-DD}\\\\
\\textbf{Email ID : \\href{mailto:your.email@example.com}{your.email@example.com}}
\\end{minipage}
\\hfill
\\begin{minipage}{0.38\\textwidth}
\\raggedright
\\textbf{Enrollment No.: ENROLLMENT\\_NO}\\\\
\\textbf{Department : Your Department}\\\\
\\textbf{Gender : Your Gender}\\\\
\\textbf{Specialization : Your Specialization}\\\\
\\textbf{Mobile \\# : +91 XXXXXXXXXX}
\\end{minipage}

\\vspace{10pt}


\\startSection{Career Objective}

A motivated and detail-oriented undergraduate student seeking opportunities to apply technical skills in software development, data analysis, and problem-solving. Passionate about learning new technologies and contributing to impactful projects.

\\vspace{6pt}


\\startSection{Education}

\\noindent
\\parbox[t]{3.2cm}{\\raggedright \\textbf{Degree / Certificate}} \\hfill
\\parbox[t]{3.2cm}{\\raggedright \\textbf{University / Board}} \\hfill
\\parbox[t]{4.5cm}{\\raggedright \\textbf{Institute / School}} \\hfill
\\parbox[t]{2.6cm}{\\raggedright \\textbf{Year of Passing}} \\hfill
\\parbox[t]{2.5cm}{\\raggedright \\textbf{CGPA / Percentage}}

\\noindent\\hrulefill

\\noindent
\\parbox[t]{3.2cm}{Graduation} \\hfill
\\parbox[t]{3.2cm}{University Name} \\hfill
\\parbox[t]{4.5cm}{College Name, City} \\hfill
\\parbox[t]{2.6cm}{2027} \\hfill
\\parbox[t]{2.5cm}{8.0}

\\noindent\\hrulefill

\\noindent
\\parbox[t]{3.2cm}{12th} \\hfill
\\parbox[t]{3.2cm}{CBSE} \\hfill
\\parbox[t]{4.5cm}{School Name, City} \\hfill
\\parbox[t]{2.6cm}{2023} \\hfill
\\parbox[t]{2.5cm}{90.0}

\\noindent\\hrulefill

\\noindent
\\parbox[t]{3.2cm}{10th} \\hfill
\\parbox[t]{3.2cm}{CBSE} \\hfill
\\parbox[t]{4.5cm}{School Name, City} \\hfill
\\parbox[t]{2.6cm}{2021} \\hfill
\\parbox[t]{2.5cm}{92.0}

\\noindent\\hrulefill
\\vspace{6pt}


\\startSection{Scholastic Achievements}
\\begin{itemize}
    \\item Secured top percentile in national-level competitive examination.
    \\item Selected among top teams in a national hackathon.
    \\item Organized a major technical/cultural event in college.
    \\item Active participant in coding competitions and workshops.
    \\item Won first prize in inter-college debate competition.
    \\item Published a research paper in an international journal.
\\end{itemize}


\\startSection{Work Experience}

\\textbf{Tech Company Name} \\hfill Month Year – Month Year  
\\textit{Software Engineering Intern}
\\begin{itemize}
    \\item Worked on real-world industry projects involving microservices architecture.
    \\item Collaborated with cross-functional teams to deliver features on time.
    \\item Improved system performance by optimizing database queries.
    \\item Wrote comprehensive unit and integration tests.
\\end{itemize}

\\vspace{4pt}

\\textbf{NGO / Startup Name} \\hfill Month Year – Month Year  
\\textit{Full Stack Developer Intern}
\\begin{itemize}
    \\item Contributed to meaningful social/technical work impacting 10,000+ users.
    \\item Gained hands-on practical experience with agile methodologies.
    \\item Designed and implemented RESTful APIs.
\\end{itemize}

\\vspace{4pt}

\\textbf{Freelance / Open Source} \\hfill Month Year – Month Year  
\\textit{Contributor}
\\begin{itemize}
    \\item Contributed to open-source projects on GitHub.
    \\item Fixed critical bugs and improved documentation.
\\end{itemize}



\\section*{Projects}
\\newlength{\\projtext}
\\setlength{\\projtext}{0.72\\textwidth}


\\noindent
\\textbf{Data Analytics Project} \\hfill \\text{Jan 2025}

\\begin{itemize}
\\item \\parbox[t]{\\projtext}{\\raggedright
Built an end-to-end data pipeline using cloud technologies.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Processed real-world datasets and visualized insights using dashboards.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Deployed the project using modern DevOps tools.}
\\end{itemize}
\\vspace{6pt}

\\noindent
\\textbf{Web Application} \\hfill \\text{Nov 2024 – Jan 2025}

\\begin{itemize}
\\item \\parbox[t]{\\projtext}{\\raggedright
Developed a full-stack web application with authentication and authorization.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Used React, Node.js, and PostgreSQL for the tech stack.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Deployed the application on AWS with CI/CD pipeline.}
\\end{itemize}
\\vspace{6pt}

\\noindent
\\textbf{Machine Learning Model} \\hfill \\text{Aug 2024 – Oct 2024}

\\begin{itemize}
\\item \\parbox[t]{\\projtext}{\\raggedright
Built a classification model using scikit-learn and TensorFlow.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Achieved 95\\% accuracy on the test dataset.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Deployed as a REST API using Flask.}
\\end{itemize}
\\vspace{6pt}

\\noindent
\\textbf{Mobile Application} \\hfill \\text{May 2024 – Jul 2024}

\\begin{itemize}
\\item \\parbox[t]{\\projtext}{\\raggedright
Developed a cross-platform mobile app using React Native.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Integrated push notifications and real-time chat features.}
\\item \\parbox[t]{\\projtext}{\\raggedright
Published on Google Play Store with 1000+ downloads.}
\\end{itemize}
\\vspace{6pt}


\\startSection{Technical Skills}

\\begin{itemize}
    \\item \\textbf{Operating Systems} : Windows, Linux (Ubuntu, CentOS), macOS
    \\item \\textbf{Programming Languages} : C, C++, Java, Python, SQL, JavaScript, TypeScript
    \\item \\textbf{Web Technologies} : HTML5, CSS3, React.js, Next.js, Node.js, Express.js, Flask, Django
    \\item \\textbf{Databases} : MySQL, PostgreSQL, MongoDB, Redis
    \\item \\textbf{Cloud \\& DevOps} : AWS, Docker, Kubernetes, CI/CD, Terraform
    \\item \\textbf{Tools \\& Software} : Git, GitHub, VS Code, Jupyter, Postman, Figma, Jira
    \\item \\textbf{ML / AI} : scikit-learn, TensorFlow, PyTorch, Pandas, NumPy
\\end{itemize}

\\vspace{6pt}


\\startSection{Courses Undertaken}

\\noindent
\\begin{tabular}{p{0.48\\textwidth} p{0.48\\textwidth}}

\\hspace{1.2cm}\\textbf{Core} &
\\hspace{1.2cm}\\textbf{Breadth / Electives} \\\\

\\begin{itemize}
    \\item Data Structures \\& Algorithms
    \\item Object Oriented Programming
    \\item Computer Networks
    \\item Database Management Systems
    \\item Operating Systems
    \\item Theory of Computation
    \\item Compiler Design
\\end{itemize}
&
\\begin{itemize}
    \\item Web Development
    \\item Cloud Computing
    \\item Machine Learning
    \\item Software Engineering
    \\item Cyber Security
    \\item Artificial Intelligence
    \\item Data Science
\\end{itemize}
\\\\

\\end{tabular}

\\vspace{6pt}


\\startSection{Certifications}
\\begin{itemize}
    \\item AWS Cloud Practitioner — Amazon Web Services, 2024
    \\item Google Data Analytics Professional Certificate — Coursera, 2024
    \\item Full Stack Web Development — Udemy, 2023
    \\item Python for Data Science — IBM, 2023
\\end{itemize}

\\vspace{6pt}


\\startSection{Positions of Responsibility}

\\textbf{Technical Coordinator} \\hfill April 2024 – Present
\\begin{itemize}
    \\item Led a team of 15 members for college technical events.
    \\item Organized 10+ workshops and coding competitions.
    \\item Managed technical logistics for annual tech fest with 2000+ participants.
\\end{itemize}

\\vspace{4pt}

\\textbf{Class Representative} \\hfill Aug 2023 – Present
\\begin{itemize}
    \\item Acted as liaison between students and faculty.
    \\item Coordinated academic schedules and resolved student concerns.
\\end{itemize}

\\vspace{6pt}


\\startSection{Extracurricular Activities}

\\textbf{Member, Coding Club} \\hfill 2023 – Present
\\begin{itemize}
    \\item Participated in weekly coding contests on Codeforces and LeetCode.
    \\item Mentored 20+ juniors in competitive programming.
\\end{itemize}

\\vspace{4pt}

\\textbf{Volunteer, NSS} \\hfill 2022 – Present
\\begin{itemize}
    \\item Participated in community service and rural development programs.
    \\item Organized blood donation camps and awareness drives.
\\end{itemize}

\\vspace{4pt}

\\textbf{Sports \\& Hobbies}
\\begin{itemize}
    \\item District-level table tennis player.
    \\item Avid reader and tech blogger.
    \\item Photography enthusiast.
\\end{itemize}


\\startSection{References}

Available upon request.


\\end{document}`;
