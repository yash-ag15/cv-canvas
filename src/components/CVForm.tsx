import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, User, GraduationCap, Briefcase, FolderOpen, Wrench, BookOpen, Award, Heart } from "lucide-react";
import type { CVData } from "@/data/cvTypes";

interface CVFormProps {
  data: CVData;
  onChange: (data: CVData) => void;
  type: "1page" | "2page";
}

const SectionHeader = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-border">
    <Icon className="w-4 h-4 text-primary" />
    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">{title}</h3>
  </div>
);

const CVForm = ({ data, onChange, type }: CVFormProps) => {
  const update = <K extends keyof CVData>(key: K, value: CVData[K]) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-8 p-5">
      {/* Header Information */}
      <section>
        <SectionHeader icon={User} title="Header Information" />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs text-muted-foreground">Full Name</Label>
            <Input value={data.name} onChange={(e) => update("name", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">UG Year</Label>
            <Input value={data.ugYear} onChange={(e) => update("ugYear", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">College</Label>
            <Input value={data.college} onChange={(e) => update("college", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Date of Birth</Label>
            <Input value={data.dob} onChange={(e) => update("dob", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Email</Label>
            <Input value={data.email} onChange={(e) => update("email", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Enrollment No.</Label>
            <Input value={data.enrollmentNo} onChange={(e) => update("enrollmentNo", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Department</Label>
            <Input value={data.department} onChange={(e) => update("department", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Gender</Label>
            <Input value={data.gender} onChange={(e) => update("gender", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Specialization</Label>
            <Input value={data.specialization} onChange={(e) => update("specialization", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Mobile</Label>
            <Input value={data.mobile} onChange={(e) => update("mobile", e.target.value)} />
          </div>
        </div>
      </section>

      {/* Education */}
      <section>
        <SectionHeader icon={GraduationCap} title="Education" />
        {data.education.map((edu, i) => (
          <div key={i} className="grid grid-cols-5 gap-2 mb-3 items-end">
            <div>
              <Label className="text-xs text-muted-foreground">Degree</Label>
              <Input value={edu.degree} onChange={(e) => {
                const updated = [...data.education];
                updated[i] = { ...edu, degree: e.target.value };
                update("education", updated);
              }} />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">University</Label>
              <Input value={edu.university} onChange={(e) => {
                const updated = [...data.education];
                updated[i] = { ...edu, university: e.target.value };
                update("education", updated);
              }} />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Institute</Label>
              <Input value={edu.institute} onChange={(e) => {
                const updated = [...data.education];
                updated[i] = { ...edu, institute: e.target.value };
                update("education", updated);
              }} />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Year</Label>
              <Input value={edu.year} onChange={(e) => {
                const updated = [...data.education];
                updated[i] = { ...edu, year: e.target.value };
                update("education", updated);
              }} />
            </div>
            <div className="flex gap-1 items-end">
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground">Score</Label>
                <Input value={edu.score} onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...edu, score: e.target.value };
                  update("education", updated);
                }} />
              </div>
              {data.education.length > 1 && (
                <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0" onClick={() => {
                  update("education", data.education.filter((_, j) => j !== i));
                }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
          </div>
        ))}
        <Button variant="outline" size="sm" className="mt-1 text-xs" onClick={() => {
          update("education", [...data.education, { degree: "", university: "", institute: "", year: "", score: "" }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Education
        </Button>
      </section>

      {/* Achievements */}
      <section>
        <SectionHeader icon={Award} title="Scholastic Achievements" />
        {data.achievements.map((a, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <Input value={a} className="flex-1" onChange={(e) => {
              const updated = [...data.achievements];
              updated[i] = e.target.value;
              update("achievements", updated);
            }} />
            {data.achievements.length > 1 && (
              <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0" onClick={() => {
                update("achievements", data.achievements.filter((_, j) => j !== i));
              }}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>
        ))}
        <Button variant="outline" size="sm" className="mt-1 text-xs" onClick={() => update("achievements", [...data.achievements, ""])}>
          <Plus className="w-3 h-3 mr-1" /> Add Achievement
        </Button>
      </section>

      <section>
        <SectionHeader icon={Briefcase} title="Work Experience" />
        {data.experience.map((exp, i) => (
          <div key={i} className="mb-4 p-3 rounded-lg bg-muted/50 border border-border">
            <div className="flex justify-between items-start mb-2">
              <div className="grid grid-cols-3 gap-2 flex-1">
                <div>
                  <Label className="text-xs text-muted-foreground">Company</Label>
                  <Input value={exp.company} onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...exp, company: e.target.value };
                    update("experience", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Role</Label>
                  <Input value={exp.role} placeholder="Optional" onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...exp, role: e.target.value };
                    update("experience", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <Input value={exp.duration} onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...exp, duration: e.target.value };
                    update("experience", updated);
                  }} />
                </div>
              </div>
              {data.experience.length > 1 && (
                <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0 ml-2" onClick={() => {
                  update("experience", data.experience.filter((_, j) => j !== i));
                }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
            <Label className="text-xs text-muted-foreground">Points (one per line)</Label>
            <Textarea value={exp.points.join("\n")} rows={3} onChange={(e) => {
              const updated = [...data.experience];
              updated[i] = { ...exp, points: e.target.value.split("\n") };
              update("experience", updated);
            }} />
          </div>
        ))}
        <Button variant="outline" size="sm" className="text-xs" onClick={() => {
          update("experience", [...data.experience, { company: "", role: "", duration: "", points: [""] }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Experience
        </Button>
      </section>

      {/* Projects */}
      {/* Projects */}
      <section>
        <SectionHeader icon={FolderOpen} title="Projects" />

        {data.projects.map((proj, i) => (
          <div key={i} className="mb-4 p-3 rounded-lg bg-muted/50 border border-border">

            {/* Title + Date */}
            <div className="flex justify-between items-start mb-2">
              <div className="grid grid-cols-2 gap-2 flex-1">

                <div>
                  <Label className="text-xs text-muted-foreground">Title</Label>
                  <Input
                    value={proj.title}
                    onChange={(e) => {
                      const updated = [...data.projects];
                      updated[i] = { ...proj, title: e.target.value };
                      update("projects", updated);
                    }}
                  />
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Date</Label>
                  <Input
                    value={proj.date}
                    onChange={(e) => {
                      const updated = [...data.projects];
                      updated[i] = { ...proj, date: e.target.value };
                      update("projects", updated);
                    }}
                  />
                </div>

              </div>

              {data.projects.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0 ml-2"
                  onClick={() => {
                    update("projects", data.projects.filter((_, j) => j !== i));
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>

            {/* 🔥 Project Type (ONLY 2 PAGE) */}
            {type === "2page" && (
              <div className="mb-2">
                <Label className="text-xs text-muted-foreground">Project Type</Label>
                <select
                  className="w-full border rounded px-2 py-1 text-sm"
                  value={proj.type}
                  onChange={(e) => {
                    const updated = [...data.projects];
                    updated[i] = {
                      ...proj,
                      type: e.target.value as "academic" | "technical",
                    };
                    update("projects", updated);
                  }}
                >
                  <option value="technical">Technical Project</option>
                  <option value="academic">Academic Project</option>
                </select>
              </div>
            )}

            {/* 🔥 Tech Stack */}
            <div className="mb-2">
              <Label className="text-xs text-muted-foreground">
                Tech Stack (optional)
              </Label>
              <Input
                value={proj.techStack || ""}
                onChange={(e) => {
                  const updated = [...data.projects];
                  updated[i] = { ...proj, techStack: e.target.value };
                  update("projects", updated);
                }}
              />
            </div>

            {/* 🔥 GitHub Links */}
            {proj.githubLinks?.map((repo, j) => (
              <div key={j} className="flex gap-2 mb-2">
                <Input
                  placeholder="Repo Name (Frontend / Backend)"
                  value={repo.label}
                  onChange={(e) => {
                    const updated = [...data.projects];

                    const updatedLinks = [...(updated[i].githubLinks || [])];
                    updatedLinks[j] = {
                      ...updatedLinks[j],
                      label: e.target.value,
                    };

                    updated[i] = {
                      ...updated[i],
                      githubLinks: updatedLinks,
                    };

                    update("projects", updated);
                  }}
                />
                <Input
                  placeholder="GitHub URL"
                  value={repo.url}
                  onChange={(e) => {
                    const updated = [...data.projects];

                    const updatedLinks = [...(updated[i].githubLinks || [])];
                    updatedLinks[j] = {
                      ...updatedLinks[j],
                      url: e.target.value,
                    };

                    updated[i] = {
                      ...updated[i],
                      githubLinks: updatedLinks,
                    };

                    update("projects", updated);
                  }}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const updated = [...data.projects];

                    const updatedLinks = (updated[i].githubLinks || []).filter(
                      (_, idx) => idx !== j
                    );

                    updated[i] = {
                      ...updated[i],
                      githubLinks: updatedLinks,
                    };

                    update("projects", updated);
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            ))}

            {/* Add Repo Button */}
            <Button
              variant="outline"
              size="sm"
              className="text-xs mb-2"
              onClick={() => {
                const updated = [...data.projects];

                updated[i] = {
                  ...updated[i],
                  githubLinks: [
                    ...(updated[i].githubLinks || []),
                    { label: "", url: "" },
                  ],
                };

                update("projects", updated);
              }}
            >
              + Add Repo
            </Button>

            {/* Points */}
            <Label className="text-xs text-muted-foreground">
              Points (one per line)
            </Label>
            <Textarea
              value={proj.points.join("\n")}
              rows={3}
              onChange={(e) => {
                const updated = [...data.projects];
                updated[i] = {
                  ...proj,
                  points: e.target.value.split("\n"),
                };
                update("projects", updated);
              }}
            />
          </div>
        ))}

        {/* 🔥 Add Project Button (UPDATED) */}
        <Button
          variant="outline"
          size="sm"
          className="text-xs"
          onClick={() => {
            update("projects", [
              ...data.projects,
              {
                title: "",
                date: "",
                points: [""],
                type: "technical",
                techStack: "",
                githubLinks: [],
              },
            ]);
          }}
        >
          <Plus className="w-3 h-3 mr-1" /> Add Project
        </Button>
      </section>

      {/* Courses */}
      {type === "2page" && (
        <section>
          <SectionHeader icon={BookOpen} title="Courses Undertaken" />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground font-semibold">
                Core Courses (one per line)
              </Label>
              <Textarea
                value={data.coreCourses.join("\n")}
                rows={5}
                onChange={(e) =>
                  update("coreCourses", e.target.value.split("\n"))
                }
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground font-semibold">
                Breadth / Elective Courses (one per line)
              </Label>
              <Textarea
                value={data.breadthCourses.join("\n")}
                rows={5}
                onChange={(e) =>
                  update("breadthCourses", e.target.value.split("\n"))
                }
              />
            </div>
          </div>
        </section>
      )}

      {/* Positions of Responsibility */}
      <section>
        <SectionHeader icon={Award} title="Positions of Responsibility" />
        {data.positions.map((pos, i) => (
          <div key={i} className="mb-4 p-3 rounded-lg bg-muted/50 border border-border">
            <div className="flex justify-between items-start mb-2">
              <div className="grid grid-cols-2 gap-2 flex-1">
                <div>
                  <Label className="text-xs text-muted-foreground">Title</Label>
                  <Input value={pos.title} onChange={(e) => {
                    const updated = [...data.positions];
                    updated[i] = { ...pos, title: e.target.value };
                    update("positions", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <Input value={pos.duration} onChange={(e) => {
                    const updated = [...data.positions];
                    updated[i] = { ...pos, duration: e.target.value };
                    update("positions", updated);
                  }} />
                </div>
              </div>
              {data.positions.length > 1 && (
                <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0 ml-2" onClick={() => {
                  update("positions", data.positions.filter((_, j) => j !== i));
                }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
            <Label className="text-xs text-muted-foreground">Points (one per line)</Label>
            <Textarea value={pos.points.join("\n")} rows={3} onChange={(e) => {
              const updated = [...data.positions];
              updated[i] = { ...pos, points: e.target.value.split("\n") };
              update("positions", updated);
            }} />
          </div>
        ))}
        <Button variant="outline" size="sm" className="text-xs" onClick={() => {
          update("positions", [...data.positions, { title: "", duration: "", points: [""] }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Position
        </Button>
      </section>

      {/* Extracurricular */}
      <section>
        <SectionHeader icon={Heart} title="Extracurricular Activities" />
        {data.extracurricular.map((act, i) => (
          <div key={i} className="mb-4 p-3 rounded-lg bg-muted/50 border border-border">
            <div className="flex justify-between items-start mb-2">
              <div className="grid grid-cols-2 gap-2 flex-1">
                <div>
                  <Label className="text-xs text-muted-foreground">Activity</Label>
                  <Input value={act.title} onChange={(e) => {
                    const updated = [...data.extracurricular];
                    updated[i] = { ...act, title: e.target.value };
                    update("extracurricular", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <Input value={act.duration} onChange={(e) => {
                    const updated = [...data.extracurricular];
                    updated[i] = { ...act, duration: e.target.value };
                    update("extracurricular", updated);
                  }} />
                </div>
              </div>
              {data.extracurricular.length > 1 && (
                <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0 ml-2" onClick={() => {
                  update("extracurricular", data.extracurricular.filter((_, j) => j !== i));
                }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
            <Label className="text-xs text-muted-foreground">Points (one per line)</Label>
            <Textarea value={act.points.join("\n")} rows={3} onChange={(e) => {
              const updated = [...data.extracurricular];
              updated[i] = { ...act, points: e.target.value.split("\n") };
              update("extracurricular", updated);
            }} />
          </div>
        ))}
        <Button variant="outline" size="sm" className="text-xs" onClick={() => {
          update("extracurricular", [...data.extracurricular, { title: "", duration: "", points: [""] }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Activity
        </Button>
      </section>
    </div>
  );
};

export default CVForm;
