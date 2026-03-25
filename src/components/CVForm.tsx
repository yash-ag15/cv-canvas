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

const SectionHeader = ({ icon: Icon, title, onClear }: { icon: React.ElementType; title: string; onClear?: () => void }) => (
  <div className="flex items-center justify-between mb-6">
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary">
        <Icon className="w-4 h-4" />
      </div>
      <h3 className="text-base font-semibold tracking-tight text-foreground">{title}</h3>
    </div>
    {onClear && (
      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive text-xs h-8 px-2" onClick={() => {
        if (window.confirm(`Are you sure you want to delete the entire ${title} section?`)) {
          onClear();
        }
      }}>
        <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Delete Section
      </Button>
    )}
  </div>
);

const CVForm = ({ data, onChange, type }: CVFormProps) => {
  const update = <K extends keyof CVData>(key: K, value: CVData[K]) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-6 p-6 pb-24 bg-muted/30">
      {/* Header Information */}
      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={User} title="Header Information" />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Full Name</Label>
            <Input value={data.name} onChange={(e) => update("name", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">UG Year</Label>
            <Input value={data.ugYear} onChange={(e) => update("ugYear", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">College</Label>
            <Input value={data.college} onChange={(e) => update("college", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Date of Birth</Label>
            <Input value={data.dob} onChange={(e) => update("dob", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Email</Label>
            <Input value={data.email} onChange={(e) => update("email", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Enrollment No.</Label>
            <Input value={data.enrollmentNo} onChange={(e) => update("enrollmentNo", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Department</Label>
            <Input value={data.department} onChange={(e) => update("department", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Gender</Label>
            <Input value={data.gender} onChange={(e) => update("gender", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Specialization</Label>
            <Input value={data.specialization} onChange={(e) => update("specialization", e.target.value)} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Mobile</Label>
            <Input value={data.mobile} onChange={(e) => update("mobile", e.target.value)} />
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={GraduationCap} title="Education" onClear={() => update("education", [])} />
        {data.education.map((edu, i) => (
          <div key={i} className="mb-4 p-4 rounded-xl bg-background border border-border/60 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Degree</Label>
                <Input value={edu.degree} onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...edu, degree: e.target.value };
                  update("education", updated);
                }} />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">University</Label>
                <Input value={edu.university} onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...edu, university: e.target.value };
                  update("education", updated);
                }} />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Institute</Label>
                <Input value={edu.institute} onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...edu, institute: e.target.value };
                  update("education", updated);
                }} />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Year</Label>
                <Input value={edu.year} onChange={(e) => {
                  const updated = [...data.education];
                  updated[i] = { ...edu, year: e.target.value };
                  update("education", updated);
                }} />
              </div>
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Score</Label>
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
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
        <Button variant="outline" size="sm" className="mt-2 text-xs w-full border-dashed" onClick={() => {
          update("education", [...data.education, { degree: "", university: "", institute: "", year: "", score: "" }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Education
        </Button>
      </section>

      {/* Achievements */}
      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={Award} title="Scholastic Achievements" onClear={() => update("achievements", [])} />
        {data.achievements.map((a, i) => (
          <div key={i} className="flex gap-2 mb-3">
            <Input value={a} className="flex-1" onChange={(e) => {
              const updated = [...data.achievements];
              updated[i] = e.target.value;
              update("achievements", updated);
            }} />
            {data.achievements.length > 1 && (
              <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive shrink-0" onClick={() => {
                update("achievements", data.achievements.filter((_, j) => j !== i));
              }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        ))}
        <Button variant="outline" size="sm" className="w-full mt-2 text-xs border-dashed" onClick={() => update("achievements", [...data.achievements, ""])}>
          <Plus className="w-3 h-3 mr-1" /> Add Achievement
        </Button>
      </section>

      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={Briefcase} title="Work Experience" onClear={() => update("experience", [])} />
        {data.experience.map((exp, i) => (
          <div key={i} className="mb-4 p-4 rounded-xl bg-background border border-border/60 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="grid grid-cols-3 gap-2 flex-1">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Company</Label>
                  <Input value={exp.company} onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...exp, company: e.target.value };
                    update("experience", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Role</Label>
                  <Input value={exp.role} placeholder="Optional" onChange={(e) => {
                    const updated = [...data.experience];
                    updated[i] = { ...exp, role: e.target.value };
                    update("experience", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Duration</Label>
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
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Points (one per line)</Label>
            <Textarea value={exp.points.join("\n")} rows={3} onChange={(e) => {
              const updated = [...data.experience];
              updated[i] = { ...exp, points: e.target.value.split("\n") };
              update("experience", updated);
            }} />
          </div>
        ))}
        <Button variant="outline" size="sm" className="w-full mt-2 text-xs border-dashed" onClick={() => {
          update("experience", [...data.experience, { company: "", role: "", duration: "", points: [""] }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Experience
        </Button>
      </section>

      {/* Projects */}
      {/* Projects */}
      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={FolderOpen} title="Projects" onClear={() => update("projects", [])} />

        {data.projects.map((proj, i) => (
          <div key={i} className="mb-4 p-4 rounded-xl bg-background border border-border/60 shadow-sm">

            {/* Title + Date */}
            <div className="flex justify-between items-start mb-4">
              <div className="grid grid-cols-2 gap-2 flex-1">

                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Title</Label>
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
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Date</Label>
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
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            {/* 🔥 Project Type (ONLY 2 PAGE) */}
            {type === "2page" && (
              <div className="mb-4">
                <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Project Type</Label>
                <select
                  className="w-full border border-input rounded-md px-3 py-2 text-sm bg-background hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
            <div className="mb-4">
              <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">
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
              <div key={j} className="flex gap-2 mb-3">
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
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}

            {/* Add Repo Button */}
            <Button
              variant="outline"
              size="sm"
              className="text-xs mb-4 border-dashed w-full"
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
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">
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

      {/* Skills */}
      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={Wrench} title="Skills" onClear={() => update("skills", { os: "", programming: "", web: "", software: "" })} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Operating Systems</Label>
            <Input value={data.skills.os} onChange={(e) => update("skills", { ...data.skills, os: e.target.value })} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Programming Skills</Label>
            <Input value={data.skills.programming} onChange={(e) => update("skills", { ...data.skills, programming: e.target.value })} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Web Technologies</Label>
            <Input value={data.skills.web} onChange={(e) => update("skills", { ...data.skills, web: e.target.value })} />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Software / Tools</Label>
            <Input value={data.skills.software} onChange={(e) => update("skills", { ...data.skills, software: e.target.value })} />
          </div>
        </div>
      </section>

      {/* Courses */}
      {type === "2page" && (
        <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <SectionHeader icon={BookOpen} title="Courses Undertaken" onClear={() => {
            update("coreCourses", []);
            update("breadthCourses", []);
          }} />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">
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
              <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">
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
      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={Award} title="Positions of Responsibility" onClear={() => update("positions", [])} />
        {data.positions.map((pos, i) => (
          <div key={i} className="mb-4 p-4 rounded-xl bg-background border border-border/60 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="grid grid-cols-2 gap-2 flex-1">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Title</Label>
                  <Input value={pos.title} onChange={(e) => {
                    const updated = [...data.positions];
                    updated[i] = { ...pos, title: e.target.value };
                    update("positions", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Duration</Label>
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
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Points (one per line)</Label>
            <Textarea value={pos.points.join("\n")} rows={3} onChange={(e) => {
              const updated = [...data.positions];
              updated[i] = { ...pos, points: e.target.value.split("\n") };
              update("positions", updated);
            }} />
          </div>
        ))}
        <Button variant="outline" size="sm" className="w-full mt-2 text-xs border-dashed" onClick={() => {
          update("positions", [...data.positions, { title: "", duration: "", points: [""] }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Position
        </Button>
      </section>

      {/* Extracurricular */}
      <section className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <SectionHeader icon={Heart} title="Extracurricular Activities" onClear={() => update("extracurricular", [])} />
        {data.extracurricular.map((act, i) => (
          <div key={i} className="mb-4 p-4 rounded-xl bg-background border border-border/60 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="grid grid-cols-2 gap-2 flex-1">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Activity</Label>
                  <Input value={act.title} onChange={(e) => {
                    const updated = [...data.extracurricular];
                    updated[i] = { ...act, title: e.target.value };
                    update("extracurricular", updated);
                  }} />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Duration</Label>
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
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
            <Label className="text-xs text-muted-foreground mb-1.5 block font-medium">Points (one per line)</Label>
            <Textarea value={act.points.join("\n")} rows={3} onChange={(e) => {
              const updated = [...data.extracurricular];
              updated[i] = { ...act, points: e.target.value.split("\n") };
              update("extracurricular", updated);
            }} />
          </div>
        ))}
        <Button variant="outline" size="sm" className="w-full mt-2 text-xs border-dashed" onClick={() => {
          update("extracurricular", [...data.extracurricular, { title: "", duration: "", points: [""] }]);
        }}>
          <Plus className="w-3 h-3 mr-1" /> Add Activity
        </Button>
      </section>
    </div>
  );
};

export default CVForm;
