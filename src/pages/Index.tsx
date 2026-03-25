import { useState, useMemo, useCallback } from "react";
import { Copy, Check, Download, FileText, Files, Sparkles, Code, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import CVForm from "@/components/CVForm";
import CVPreview from "@/components/CVPreview";
import { defaultOnePageData, defaultTwoPageData, type CVData } from "@/data/cvTypes";
import { generateOnePageLatex, generateTwoPageLatex } from "@/data/latexGenerator";

const tabs = [
  { id: "1page" as const, label: "1 Page CV", icon: FileText },
  { id: "2page" as const, label: "2 Page CV", icon: Files },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState<"1page" | "2page">("1page");
  const [onePageData, setOnePageData] = useState<CVData>(defaultOnePageData);
  const [twoPageData, setTwoPageData] = useState<CVData>(defaultTwoPageData);
  const [copied, setCopied] = useState(false);
  const [rightView, setRightView] = useState<"code" | "preview">("preview");

  const currentData = activeTab === "1page" ? onePageData : twoPageData;
  const setCurrentData = activeTab === "1page" ? setOnePageData : setTwoPageData;

  const latex = useMemo(() => {
    return activeTab === "1page"
      ? generateOnePageLatex(onePageData)
      : generateTwoPageLatex(twoPageData);
  }, [activeTab, onePageData, twoPageData]);

  const lineCount = latex.split("\n").length;

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(latex);
    setCopied(true);
    toast.success("LaTeX code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }, [latex]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([latex], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTab === "1page" ? "one_page" : "two_page"}_cv.tex`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("LaTeX file downloaded!");
  }, [latex, activeTab]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            <Sparkles className="w-4 h-4" />
            LaTeX CV Generator
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">
            Craft Your Perfect <span className="text-primary">Academic CV</span>
          </h1>
          <p className="text-base text-muted-foreground max-w-xl mx-auto mb-6">
            Fill in the form on the left — the LaTeX code updates live on the right.
            Copy or download the <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">.tex</code> file and compile on{" "}
            <a href="https://www.overleaf.com" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">Overleaf</a>.
          </p>

          {/* Steps */}
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <span className="bg-muted px-3 py-1.5 rounded-full">1. Fill your details</span>
            <span className="bg-muted px-3 py-1.5 rounded-full">2. Copy LaTeX or Download .tex</span>
            <span className="bg-muted px-3 py-1.5 rounded-full">3. Compile on Overleaf</span>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="flex gap-1 mb-4 border-b border-border">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`section-tab flex items-center gap-2 ${isActive ? "section-tab-active" : "section-tab-inactive"}`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main: Form + LaTeX side by side */}
      <main className="max-w-[1400px] mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT: Form */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="px-4 py-2.5 bg-muted border-b border-border flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="text-xs font-mono text-muted-foreground">Form Editor — Fill your details</span>
            </div>
            <div className="max-h-[75vh] overflow-y-auto">
              <CVForm data={currentData} onChange={setCurrentData}  type={activeTab}/>
            </div>
          </div>

          {/* RIGHT: LaTeX Code */}
          <div className="rounded-xl border border-border overflow-hidden shadow-sm">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 bg-muted border-b border-border">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setRightView("preview")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    rightView === "preview"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  Preview
                </button>
                <button
                  onClick={() => setRightView("code")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    rightView === "code"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Code className="w-3 h-3" />
                  LaTeX Code
                </button>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
                >
                  {copied ? (
                    <Check className="w-3 h-3 mr-1 text-primary" />
                  ) : (
                    <Copy className="w-3 h-3 mr-1" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDownload}
                  className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
                >
                  <Download className="w-3 h-3 mr-1" />
                  .tex
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="max-h-[75vh] overflow-y-auto">
              {rightView === "preview" ? (
                <CVPreview data={currentData} type={activeTab} />
              ) : (
                <div className="flex">
                  <div
                    className="select-none text-right pr-3 pl-3 py-4 text-xs font-mono leading-relaxed bg-editor-gutter text-muted-foreground border-r border-border"
                    aria-hidden="true"
                  >
                    {Array.from({ length: lineCount }, (_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                  </div>
                  <pre className="flex-1 p-4 text-xs font-mono leading-relaxed bg-editor text-foreground overflow-x-auto whitespace-pre">
                    {latex}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Built for students & professionals. Edit, copy, compile.
      </footer>
    </div>
  );
};

export default Index;
