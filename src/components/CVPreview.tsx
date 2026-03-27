import { useState, useLayoutEffect, useRef, forwardRef } from "react";
import type { CVData } from "@/data/cvTypes";

interface CVPreviewProps {
  data: CVData;
  type: "1page" | "2page";
  printRef?: React.RefObject<HTMLDivElement>;
}

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div style={{ marginTop: "14pt", marginBottom: "4pt" }}>
    <div
      style={{
        fontSize: "12pt",
        fontWeight: 700,
        letterSpacing: "0.5pt",
        paddingBottom: "2pt",
        borderBottom: "1pt solid #000",
        lineHeight: 1.3,
      }}
    >
      {children}
    </div>
  </div>
);

const BulletList = ({ items }: { items: string[] }) => {
  const filtered = items.filter(Boolean);
  if (!filtered.length) return null;
  return (
    <ul
      style={{
        margin: "2pt 0 0 0",
        paddingLeft: "18pt",
        listStyleType: "disc",
      }}
    >
      {filtered.map((item, i) => (
        <li key={i} style={{ marginBottom: "1pt", lineHeight: 1.35 }}>
          {item}
        </li>
      ))}
    </ul>
  );
};

const PageContainer = forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    pageNumber?: number;
    totalPages?: number;
    breakAfter?: boolean;
  }
>(({ children, pageNumber, totalPages, breakAfter = false }, ref) => (
  <div
    ref={ref}
    className={`cv-page${breakAfter ? " cv-page-break" : ""}`}
    style={{
      width: "210mm",
      height: "297mm",
      overflow: "hidden",
      padding: "0.6in 0.7in",
      backgroundColor: "#fff",
      color: "#000",
      fontFamily: "'Georgia', 'Times New Roman', 'CMU Serif', serif",
      fontSize: "10pt",
      lineHeight: 1.35,
      position: "relative",
      boxShadow: "0 2px 12px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08)",
      boxSizing: "border-box",
    }}
  >
    {children}
    {pageNumber && totalPages && (
      <div
        style={{
          position: "absolute",
          bottom: "0.4in",
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: "9pt",
          color: "#444",
        }}
      >
        {pageNumber}
      </div>
    )}
  </div>
));

const Header = ({ data }: { data: CVData }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      marginBottom: "8pt",
      marginLeft: "-14pt",
    }}
  >
    {/* Logo */}
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        marginRight: "14pt",
      }}
    >
      <img
        src="./college.jpeg"
        style={{
          height: "3.2cm",
          width: "auto",
          objectFit: "contain",
          marginTop: "-9pt",
        }}
      />
    </div>

    {/* Left */}
    <div
      style={{
        width: "44%",
        lineHeight: 1.25,
      }}
    >
      <div
        style={{
          fontSize: "11pt",
          fontWeight: 700,
          marginBottom: "2pt",
        }}
      >
        {data.name}
      </div>

      <div style={{ fontWeight: 700 }}>{data.ugYear}</div>
      <div style={{ fontWeight: 700 }}>{data.college}</div>
      <div style={{ fontWeight: 700 }}>D.O.B.: {data.dob}</div>
      <div style={{ fontWeight: 700 }}>
        Email:{" "}
        <span style={{ color: "#0000EE", textDecoration: "underline" }}>
          {data.email}
        </span>
      </div>
    </div>

    {/* Right */}
    <div
      style={{
        width: "44%",
        marginLeft: "auto",
        lineHeight: 1.25,
      }}
    >
      <div style={{ fontWeight: 700 }}>Enrollment No.: {data.enrollmentNo}</div>
      <div style={{ fontWeight: 700 }}>Department : {data.department}</div>
      <div style={{ fontWeight: 700 }}>Gender : {data.gender}</div>
      <div style={{ fontWeight: 700 }}>
        Specialization : {data.specialization}
      </div>
      <div style={{ fontWeight: 700 }}>Mobile # : {data.mobile}</div>
    </div>
  </div>
);

const EducationTable = ({ education }: { education: CVData["education"] }) => (
  <div>
    {/* Header row */}
    <div
      style={{
        display: "flex",
        fontWeight: 700,
        fontSize: "9.5pt",
        borderBottom: "0.5pt solid #000",
        paddingBottom: "3pt",
        marginBottom: "3pt",
      }}
    >
      <div style={{ width: "18%" }}>Degree / Certificate</div>
      <div style={{ width: "18%" }}>University / Board</div>
      <div style={{ width: "28%" }}>Institute / School</div>
      <div style={{ width: "16%" }}>Year of Passing</div>
      <div style={{ width: "18%", textAlign: "right" }}>CGPA / Percentage</div>
    </div>
    {education.map((edu, i) => (
      <div key={i}>
        <div
          style={{
            display: "flex",
            fontSize: "9.5pt",
            paddingTop: "2pt",
            paddingBottom: "2pt",
            borderBottom: "0.5pt solid #aaa",
          }}
        >
          <div style={{ width: "20%" }}>{edu.degree}</div>
          <div style={{ width: "18%" }}>{edu.university}</div>
          <div style={{ width: "28%" }}>{edu.institute}</div>
          <div style={{ width: "16%" }}>{edu.year}</div>
          <div style={{ width: "14%", textAlign: "right" }}>{edu.score}</div>
        </div>
      </div>
    ))}
  </div>
);

const ExperienceBlock = ({ entries }: { entries: CVData["experience"] }) =>
  entries
    .filter((exp) => exp.company)
    .map((exp, i) => (
      <div key={i} style={{ marginBottom: "6pt" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 700 }}>{exp.company}</span>
          <span>{exp.duration}</span>
        </div>
        {exp.role && (
          <div style={{ fontStyle: "italic", fontSize: "9.5pt" }}>
            {exp.role}
          </div>
        )}
        <BulletList items={exp.points} />
      </div>
    ));

const ProjectBlock = ({ projects }: { projects: CVData["projects"] }) =>
  projects
    .filter((proj) => proj.title)
    .map((proj, i) => {
      const filledLinks = proj.githubLinks?.filter((r) => r.url) ?? [];
      return (
        <div key={i} style={{ marginBottom: "6pt" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <span>
              <span style={{ fontWeight: 700 }}>{proj.title}</span>
              {proj.techStack && (
                <span style={{ fontSize: "8.5pt", fontStyle: "italic" }}>
                  {" "}
                  | {proj.techStack}
                </span>
              )}
              {filledLinks.length > 0 && (
                <span style={{ fontSize: "8.5pt" }}>
                  {" | "}
                  {filledLinks.map((repo, j, arr) => (
                    <span key={j}>
                      <a
                        href={repo.url}
                        style={{
                          color: "#0000EE",
                          textDecoration: "underline",
                        }}
                        target="_blank"
                      >
                        {repo.label || "GitHub"}
                      </a>
                      {j !== arr.length - 1 && " | "}
                    </span>
                  ))}
                </span>
              )}
            </span>
            <span>{proj.date}</span>
          </div>
          <BulletList items={proj.points} />
        </div>
      );
    });

const PositionBlock = ({
  entries,
}: {
  entries: { title: string; duration: string; points: string[] }[];
}) =>
  entries
    .filter((pos) => pos.title)
    .map((pos, i) => (
      <div key={i} style={{ marginBottom: "6pt" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 700 }}>{pos.title}</span>
          <span>{pos.duration}</span>
        </div>
        <BulletList items={pos.points} />
      </div>
    ));

const SkillsList = ({
  skills,
  type,
}: {
  skills: CVData["skills"];
  type: "1page" | "2page";
}) => (
  <ul
    style={{ margin: "2pt 0 0 0", paddingLeft: "18pt", listStyleType: "disc" }}
  >
    {skills.os && (
      <li style={{ marginBottom: "1pt", lineHeight: 1.35 }}>
        <span style={{ fontWeight: 700 }}>Operating Systems</span> : {skills.os}
      </li>
    )}
    {skills.programming && (
      <li style={{ marginBottom: "1pt", lineHeight: 1.35 }}>
        <span style={{ fontWeight: 700 }}>
          {type === "2page" ? "Programming Skills" : "Programming Skills"}
        </span>{" "}
        : {skills.programming}
      </li>
    )}
    {skills.web && (
      <li style={{ marginBottom: "1pt", lineHeight: 1.35 }}>
        <span style={{ fontWeight: 700 }}>
          {type === "2page" ? "Web Technologies" : "Web Designing"}
        </span>{" "}
        : {skills.web}
      </li>
    )}
    {skills.software && (
      <li style={{ marginBottom: "1pt", lineHeight: 1.35 }}>
        <span style={{ fontWeight: 700 }}>
          {type === "2page" ? "Tools" : "Software Skills"}
        </span>{" "}
        : {skills.software}
      </li>
    )}
  </ul>
);

const CoursesBlock = ({
  core,
  breadth,
  type,
}: {
  core: string[];
  breadth: string[];
  type: "1page" | "2page";
}) => (
  <div style={{ display: "flex", gap: "12pt" }}>
    <div style={{ flex: 1 }}>
      <div
        style={{
          fontWeight: 700,
          marginBottom: "2pt",
          paddingLeft: "18pt",
        }}
      >
        Core
      </div>
      <BulletList items={core} />
    </div>
    <div style={{ flex: 1 }}>
      <div
        style={{
          fontWeight: 700,
          marginBottom: "2pt",
          paddingLeft: "18pt",
        }}
      >
        {type === "2page" ? "Breadth" : "Breadth"}
      </div>
      <BulletList items={breadth} />
    </div>
  </div>
);

/* ======================== 1-PAGE CV ======================== */
export const OnePagePreview = ({ data }: { data: CVData }) => (
  <PageContainer>
    <Header data={data} />

    {data.education && data.education.length > 0 && (
      <>
        <SectionTitle>Education</SectionTitle>
        <EducationTable education={data.education} />
      </>
    )}

    {data.achievements && data.achievements.filter(Boolean).length > 0 && (
      <>
        <SectionTitle>Scholastic Achievements</SectionTitle>
        <BulletList items={data.achievements} />
      </>
    )}

    {data.experience && data.experience.length > 0 && (
      <>
        <SectionTitle>Work Experience</SectionTitle>
        <ExperienceBlock entries={data.experience} />
      </>
    )}

    {data.projects && data.projects.length > 0 && (
      <>
        <SectionTitle>Projects</SectionTitle>
        <ProjectBlock projects={data.projects} />
      </>
    )}

    {(data.skills.os ||
      data.skills.programming ||
      data.skills.web ||
      data.skills.software) && (
      <>
        <SectionTitle>Platforms Worked</SectionTitle>
        <SkillsList skills={data.skills} type="1page" />
      </>
    )}

    {data.positions && data.positions.length > 0 && (
      <>
        <SectionTitle>Positions of Responsibility</SectionTitle>
        <PositionBlock entries={data.positions} />
      </>
    )}

    {data.extracurricular && data.extracurricular.length > 0 && (
      <>
        <SectionTitle>Extracurricular Activities</SectionTitle>
        <PositionBlock entries={data.extracurricular} />
      </>
    )}
  </PageContainer>
);

/* ======================== 2-PAGE CV ======================== */
const MOVEABLE_SECTIONS = [
  "skills",
  "technical",
  "academic",
  "experience",
] as const;
type MoveableSection = (typeof MOVEABLE_SECTIONS)[number];

const renderProjectList = (
  projects: CVData["projects"],
  type: "academic" | "technical",
) =>
  projects
    .filter((p) => p.type === type)
    .map((proj, i) => {
      const filledLinks = proj.githubLinks?.filter((r) => r.url) ?? [];
      return (
        <div key={i} style={{ marginBottom: "6pt" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <span>
              <span style={{ fontWeight: 700 }}>{proj.title}</span>
              {proj.techStack && (
                <span style={{ fontSize: "8.5pt", fontStyle: "italic" }}>
                  {" "}
                  | {proj.techStack}
                </span>
              )}
              {filledLinks.length > 0 && (
                <span style={{ fontSize: "8.5pt" }}>
                  {" | "}
                  {filledLinks.map((repo, j, arr) => (
                    <span key={j}>
                      <a
                        href={repo.url}
                        style={{
                          color: "#0000EE",
                          textDecoration: "underline",
                        }}
                        target="_blank"
                      >
                        {repo.label || "GitHub"}
                      </a>
                      {j !== arr.length - 1 && " | "}
                    </span>
                  ))}
                </span>
              )}
            </span>
            <span>{proj.date}</span>
          </div>
          <BulletList items={proj.points} />
        </div>
      );
    });

export const TwoPagePreview = ({ data }: { data: CVData }) => {
  const [page2Overflow, setPage2Overflow] = useState<MoveableSection[]>([]);
  const prevDataRef = useRef(data);
  const page1Ref = useRef<HTMLDivElement>(null);
  const isStable = useRef(false);

  // Reset overflow when data changes (synchronous derived-state pattern)
  if (prevDataRef.current !== data) {
    prevDataRef.current = data;
    setPage2Overflow([]);
    isStable.current = false;
  }

  // After each render, check if page 1 overflows and push next section to page 2.
  // Stop once stable to prevent re-triggering on unrelated re-renders.
  useLayoutEffect(() => {
    if (isStable.current) return;
    const el = page1Ref.current;
    if (!el) return;
    // +20px buffer to absorb subpixel rounding at various zoom levels and font rendering differences
    if (el.scrollHeight > el.clientHeight + 20) {
      setPage2Overflow((prev) => {
        const next = MOVEABLE_SECTIONS.find((s) => !prev.includes(s));
        if (!next) {
          isStable.current = true;
          return prev;
        }
        return [...prev, next];
      });
    } else {
      isStable.current = true;
    }
  });

  const onP1 = (s: MoveableSection) => !page2Overflow.includes(s);
  const hasSkills = !!(
    data.skills.os ||
    data.skills.programming ||
    data.skills.web ||
    data.skills.software
  );
  const hasAcademic = data.projects.some((p) => p.type === "academic");
  const hasTechnical = data.projects.some((p) => p.type === "technical");
  const hasExperience = data.experience.some((e) => e.company);

  return (
    <div
      className="cv-pages-wrapper"
      style={{ display: "flex", flexDirection: "column", gap: "24px" }}
    >
      {/* Page 1 */}
      <PageContainer
        ref={page1Ref}
        pageNumber={1}
        totalPages={2}
        breakAfter={true}
      >
        <Header data={data} />

        {data.education && data.education.length > 0 && (
          <>
            <SectionTitle>Academic Details</SectionTitle>
            <EducationTable education={data.education} />
          </>
        )}

        {data.achievements && data.achievements.filter(Boolean).length > 0 && (
          <>
            <SectionTitle>Scholastic Achievements</SectionTitle>
            <BulletList items={data.achievements} />
          </>
        )}

        {hasExperience && onP1("experience") && (
          <>
            <SectionTitle>Work Experience</SectionTitle>
            <ExperienceBlock entries={data.experience} />
          </>
        )}

        {hasAcademic && onP1("academic") && (
          <>
            <SectionTitle>Academic Projects</SectionTitle>
            {renderProjectList(data.projects, "academic")}
          </>
        )}

        {hasTechnical && onP1("technical") && (
          <>
            <SectionTitle>Technical Projects</SectionTitle>
            {renderProjectList(data.projects, "technical")}
          </>
        )}

        {hasSkills && onP1("skills") && (
          <>
            <SectionTitle>
              Platforms, Languages, Technologies &amp; Tools Worked
            </SectionTitle>
            <SkillsList skills={data.skills} type="2page" />
          </>
        )}
      </PageContainer>

      {/* Page 2 */}
      <PageContainer pageNumber={2} totalPages={2}>
        {/* Sections pushed from page 1 due to overflow */}
        {hasExperience && !onP1("experience") && (
          <>
            <SectionTitle>Work Experience</SectionTitle>
            <ExperienceBlock entries={data.experience} />
          </>
        )}

        {hasAcademic && !onP1("academic") && (
          <>
            <SectionTitle>Academic Projects</SectionTitle>
            {renderProjectList(data.projects, "academic")}
          </>
        )}

        {hasTechnical && !onP1("technical") && (
          <>
            <SectionTitle>Technical Projects</SectionTitle>
            {renderProjectList(data.projects, "technical")}
          </>
        )}

        {hasSkills && !onP1("skills") && (
          <>
            <SectionTitle>
              Platforms, Languages, Technologies &amp; Tools Worked
            </SectionTitle>
            <SkillsList skills={data.skills} type="2page" />
          </>
        )}

        {/* Regular page 2 content */}
        {((data.coreCourses && data.coreCourses.filter(Boolean).length > 0) ||
          (data.breadthCourses &&
            data.breadthCourses.filter(Boolean).length > 0)) && (
          <>
            <SectionTitle>Courses Undertaken</SectionTitle>
            <CoursesBlock
              core={data.coreCourses}
              breadth={data.breadthCourses}
              type="2page"
            />
            <div
              style={{ marginTop: "4pt", fontSize: "9pt", fontStyle: "italic" }}
            >
              * Courses marked are ongoing in current semester
            </div>
          </>
        )}

        {data.positions && data.positions.length > 0 && (
          <>
            <SectionTitle>Positions of Responsibility</SectionTitle>
            <PositionBlock entries={data.positions} />
          </>
        )}

        {data.extracurricular && data.extracurricular.length > 0 && (
          <>
            <SectionTitle>Extracurricular Activities</SectionTitle>
            <PositionBlock entries={data.extracurricular} />
          </>
        )}
      </PageContainer>
    </div>
  );
};

const PREVIEW_SCALE = 0.72;

const CVPreview = ({ data, type, printRef }: CVPreviewProps) => {
  return (
    <div
      style={{
        background: "hsl(220 20% 94%)",
        backgroundImage:
          "radial-gradient(circle, hsl(220 15% 78%) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        padding: "28px",
        paddingBottom: "20px",
        display: "flex",
        justifyContent: "center",
        minHeight: "100%",
      }}
    >
      {/*
        transform: scale keeps DOM measurements at 100% (same as print),
        so overflow detection and visual output are fully consistent.
        The negative margin collapses the extra layout space the transform leaves behind.
      */}
      <div
        style={{
          transformOrigin: "top center",
          transform: `scale(${PREVIEW_SCALE})`,
          marginBottom: `calc((${PREVIEW_SCALE} - 1) * 100%)`,
        }}
      >
        <div ref={printRef}>
          {type === "1page" ? (
            <OnePagePreview data={data} />
          ) : (
            <TwoPagePreview data={data} />
          )}
        </div>
      </div>
    </div>
  );
};

export default CVPreview;
