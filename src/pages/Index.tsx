import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import LatexEditor from "@/components/LatexEditor";
import { onePageTemplate, twoPageTemplate } from "@/data/latexTemplates";
import { FileText, Files } from "lucide-react";

const tabs = [
  { id: "1page", label: "1 Page CV", icon: FileText },
  { id: "2page", label: "2 Page CV", icon: Files },
] as const;

const Index = () => {
  const [activeTab, setActiveTab] = useState<"1page" | "2page">("1page");

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      <main id="editor" className="max-w-5xl mx-auto px-4 pb-20">
        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-border">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`section-tab flex items-center gap-2 ${
                  isActive ? "section-tab-active" : "section-tab-inactive"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Instruction */}
        <p className="text-sm text-muted-foreground mb-4">
          Edit the LaTeX template below with your details. Replace the placeholder text, then copy or download the <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">.tex</code> file and compile it using{" "}
          <a
            href="https://www.overleaf.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:text-primary/80"
          >
            Overleaf
          </a>{" "}
          or any LaTeX compiler.
        </p>

        {/* Editor */}
        {activeTab === "1page" ? (
          <LatexEditor defaultValue={onePageTemplate} label="one_page" />
        ) : (
          <LatexEditor defaultValue={twoPageTemplate} label="two_page" />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Built for students & professionals. Edit, copy, compile.
      </footer>
    </div>
  );
};

export default Index;
