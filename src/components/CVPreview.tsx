import type { CVData } from "@/data/cvTypes";

interface CVPreviewProps {
  data: CVData;
  type: "1page" | "2page";
}

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-4 mb-1">
    <h2 className="text-[11px] font-bold uppercase tracking-wide border-b border-foreground/40 pb-0.5">
      {children}
    </h2>
  </div>
);

const CVPreview = ({ data, type }: CVPreviewProps) => {
  return (
    <div className="bg-white text-black p-6 min-h-full font-serif text-[9px] leading-[1.4]" style={{ fontFamily: "'Times New Roman', serif" }}>
      {/* Header */}
      <div className="flex items-start gap-4 mb-3">
        <div className="w-14 h-14 bg-gray-200 border border-gray-300 rounded flex items-center justify-center text-[7px] text-gray-500 shrink-0">
          Logo
        </div>
        <div className="flex-1 flex justify-between">
          <div className="space-y-0.5">
            <div className="text-[14px] font-bold">{data.name}</div>
            <div className="font-bold text-[9px]">{data.ugYear}</div>
            <div className="font-bold text-[9px]">{data.college}</div>
            <div className="font-bold text-[9px]">D.O.B : {data.dob}</div>
            <div className="font-bold text-[9px]">
              Email ID : <span className="text-blue-700 underline">{data.email}</span>
            </div>
          </div>
          <div className="space-y-0.5 text-right">
            <div className="font-bold text-[9px]">Enrollment No.: {data.enrollmentNo}</div>
            <div className="font-bold text-[9px]">Department : {data.department}</div>
            <div className="font-bold text-[9px]">Gender : {data.gender}</div>
            <div className="font-bold text-[9px]">Specialization : {data.specialization}</div>
            <div className="font-bold text-[9px]">Mobile # : {data.mobile}</div>
          </div>
        </div>
      </div>

      {/* Career Objective (2-page only) */}
      {type === "2page" && (
        <>
          <SectionTitle>Career Objective</SectionTitle>
          <p className="text-[9px] leading-relaxed">
            A motivated and detail-oriented undergraduate student seeking opportunities to apply technical skills in software development, data analysis, and problem-solving.
          </p>
        </>
      )}

      {/* Education */}
      <SectionTitle>Education</SectionTitle>
      <table className="w-full text-[8px] border-collapse">
        <thead>
          <tr className="border-b border-black/30">
            <th className="text-left font-bold py-0.5 pr-1">Degree / Certificate</th>
            <th className="text-left font-bold py-0.5 pr-1">University / Board</th>
            <th className="text-left font-bold py-0.5 pr-1">Institute / School</th>
            <th className="text-left font-bold py-0.5 pr-1">Year</th>
            <th className="text-left font-bold py-0.5">CGPA / %</th>
          </tr>
        </thead>
        <tbody>
          {data.education.map((edu, i) => (
            <tr key={i} className="border-b border-black/15">
              <td className="py-0.5 pr-1">{edu.degree}</td>
              <td className="py-0.5 pr-1">{edu.university}</td>
              <td className="py-0.5 pr-1">{edu.institute}</td>
              <td className="py-0.5 pr-1">{edu.year}</td>
              <td className="py-0.5">{edu.score}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Achievements */}
      <SectionTitle>Scholastic Achievements</SectionTitle>
      <ul className="list-disc pl-4 space-y-0.5">
        {data.achievements.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>

      {/* Experience */}
      <SectionTitle>Work Experience</SectionTitle>
      {data.experience.map((exp, i) => (
        <div key={i} className="mb-1.5">
          <div className="flex justify-between font-bold">
            <span>{exp.company}</span>
            <span className="font-normal">{exp.duration}</span>
          </div>
          {exp.role && <div className="italic text-[8px]">{exp.role}</div>}
          <ul className="list-disc pl-4 space-y-0.5">
            {exp.points.map((pt, j) => (
              <li key={j}>{pt}</li>
            ))}
          </ul>
        </div>
      ))}

      {/* Projects */}
      <SectionTitle>Projects</SectionTitle>
      {data.projects.map((proj, i) => (
        <div key={i} className="mb-1.5">
          <div className="flex justify-between font-bold">
            <span>{proj.title}</span>
            <span className="font-normal">{proj.date}</span>
          </div>
          <ul className="list-disc pl-4 space-y-0.5">
            {proj.points.map((pt, j) => (
              <li key={j}>{pt}</li>
            ))}
          </ul>
        </div>
      ))}

      {/* Skills */}
      <SectionTitle>{type === "2page" ? "Technical Skills" : "Platforms Worked"}</SectionTitle>
      <ul className="list-disc pl-4 space-y-0.5">
        <li><span className="font-bold">Operating Systems</span> : {data.skills.os}</li>
        <li><span className="font-bold">Programming Skills</span> : {data.skills.programming}</li>
        <li><span className="font-bold">Web Designing</span> : {data.skills.web}</li>
        <li><span className="font-bold">Software Skills</span> : {data.skills.software}</li>
      </ul>

      {/* Courses */}
      <SectionTitle>Courses Undertaken</SectionTitle>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="font-bold text-[8px] mb-0.5 ml-3">Core</div>
          <ul className="list-disc pl-4 space-y-0.5">
            {data.coreCourses.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
        <div>
          <div className="font-bold text-[8px] mb-0.5 ml-3">{type === "2page" ? "Breadth / Electives" : "Breadth"}</div>
          <ul className="list-disc pl-4 space-y-0.5">
            {data.breadthCourses.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
      </div>

      {/* Certifications (2-page only) */}
      {type === "2page" && (
        <>
          <SectionTitle>Certifications</SectionTitle>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>AWS Cloud Practitioner — Amazon Web Services, 2024</li>
            <li>Google Data Analytics Professional Certificate — Coursera, 2024</li>
            <li>Full Stack Web Development — Udemy, 2023</li>
            <li>Python for Data Science — IBM, 2023</li>
          </ul>
        </>
      )}

      {/* Positions */}
      <SectionTitle>Positions of Responsibility</SectionTitle>
      {data.positions.map((pos, i) => (
        <div key={i} className="mb-1.5">
          <div className="flex justify-between font-bold">
            <span>{pos.title}</span>
            <span className="font-normal">{pos.duration}</span>
          </div>
          <ul className="list-disc pl-4 space-y-0.5">
            {pos.points.map((pt, j) => <li key={j}>{pt}</li>)}
          </ul>
        </div>
      ))}

      {/* Extracurricular */}
      <SectionTitle>Extracurricular Activities</SectionTitle>
      {data.extracurricular.map((act, i) => (
        <div key={i} className="mb-1.5">
          <div className="flex justify-between font-bold">
            <span>{act.title}</span>
            <span className="font-normal">{act.duration}</span>
          </div>
          <ul className="list-disc pl-4 space-y-0.5">
            {act.points.map((pt, j) => <li key={j}>{pt}</li>)}
          </ul>
        </div>
      ))}

      {/* References (2-page only) */}
      {type === "2page" && (
        <>
          <SectionTitle>References</SectionTitle>
          <p>Available upon request.</p>
        </>
      )}
    </div>
  );
};

export default CVPreview;
