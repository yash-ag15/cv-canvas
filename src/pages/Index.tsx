import { useState, useCallback, useRef, useEffect } from "react";
import { FileText, Files, Sparkles, Printer, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";
import CVForm from "@/components/CVForm";
import CVPreview, {
  OnePagePreview,
  TwoPagePreview,
} from "@/components/CVPreview";
import {
  defaultOnePageData,
  defaultTwoPageData,
  type CVData,
} from "@/data/cvTypes";

const tabs = [
  { id: "1page" as const, label: "1 Page CV", icon: FileText },
  { id: "2page" as const, label: "2 Page CV", icon: Files },
];

const STORAGE_KEYS = { "1page": "cv_one_page_data", "2page": "cv_two_page_data" } as const;

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const Index = () => {
  const [activeTab, setActiveTab] = useState<"1page" | "2page">("1page");
  const [onePageData, setOnePageData] = useState<CVData>(() =>
    loadFromStorage(STORAGE_KEYS["1page"], defaultOnePageData)
  );
  const [twoPageData, setTwoPageData] = useState<CVData>(() =>
    loadFromStorage(STORAGE_KEYS["2page"], defaultTwoPageData)
  );
  const printRef = useRef<HTMLDivElement>(null);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS["1page"], JSON.stringify(onePageData));
  }, [onePageData]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS["2page"], JSON.stringify(twoPageData));
  }, [twoPageData]);

  const currentData = activeTab === "1page" ? onePageData : twoPageData;
  const setCurrentData =
    activeTab === "1page" ? setOnePageData : setTwoPageData;

  const handleClear = useCallback(() => {
    if (!window.confirm("Clear all data for this CV? This cannot be undone.")) return;
    if (activeTab === "1page") {
      setOnePageData(defaultOnePageData);
      localStorage.removeItem(STORAGE_KEYS["1page"]);
    } else {
      setTwoPageData(defaultTwoPageData);
      localStorage.removeItem(STORAGE_KEYS["2page"]);
    }
    toast.success("CV data cleared.");
  }, [activeTab]);

  const handlePrint = useCallback(() => {
    if (!printRef.current) return;

    const content = printRef.current.innerHTML;
    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) {
      toast.error("Allow popups to enable PDF printing");
      return;
    }

    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${activeTab === "1page" ? "One Page" : "Two Page"} CV</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    html, body { margin: 0; padding: 0; background: white; width: 210mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; box-shadow: none !important; }
    .cv-page { height: 297mm; min-height: unset !important; overflow: hidden; }
    .cv-page-break { page-break-after: always; break-after: page; }
    .cv-pages-wrapper { gap: 0 !important; }
  </style>
</head>
<body>${content}
<script>
  window.addEventListener('load', function() {
    window.focus();
    window.print();
    window.close();
  });
<\/script>
</body>
</html>`);
    win.document.close();
  }, [activeTab]);


  return (
    <div className="min-h-screen bg-background">
      {/* Hidden unscaled CV for printing */}
      <div
        ref={printRef}
        style={{
          position: "absolute",
          visibility: "hidden",
          pointerEvents: "none",
          top: 0,
          left: 0,
          zIndex: -1,
        }}
        aria-hidden="true"
      >
        {activeTab === "1page" ? (
          <OnePagePreview data={onePageData} />
        ) : (
          <TwoPagePreview data={twoPageData} />
        )}
      </div>
      {/* Hero */}
      <section className="relative py-6 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Craft Your Perfect <span className="text-primary">Academic CV</span>
          </h1>
        </div>
      </section>

      {/* Tabs */}
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="flex items-center justify-between mb-4 border-b border-border">
          <div className="flex gap-1">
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
          <div className="flex items-center gap-2 mb-1">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button onClick={handleClear} size="sm" variant="outline" className="gap-1.5 text-muted-foreground">
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-[220px] text-center">
                  Deletes all your filled-in details for this CV — including anything you've saved. Can't be undone.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Button onClick={handlePrint} size="sm" className="gap-1.5">
              <Printer className="w-3.5 h-3.5" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Main: Form + LaTeX side by side */}
      <main className="max-w-[1400px] mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT: Form */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="px-4 py-2.5 bg-muted border-b border-border flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="text-xs font-mono text-muted-foreground">
                Form Editor — Fill your details
              </span>
            </div>
            <div className="h-[82vh] overflow-y-auto">
              <CVForm
                data={currentData}
                onChange={setCurrentData}
                type={activeTab}
              />
            </div>
          </div>

          {/* RIGHT: Preview */}
          <div className="rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="px-4 py-2 bg-muted border-b border-border">
              <span className="text-xs font-mono text-muted-foreground">CV Preview</span>
            </div>

            <div className="h-[82vh] overflow-y-auto">
              <CVPreview data={currentData} type={activeTab} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Made by{" "}
        <a
          href="https://www.linkedin.com/in/yash-agrawal15/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-foreground/70 transition-colors hover:text-primary"
        >
          Yash Agarwal
        </a>
        <span className="mx-1 opacity-30">&amp;</span>
        <a
          href="https://www.linkedin.com/in/sahil1337/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-foreground/70 transition-colors hover:text-primary"
        >
          Sahil Gupta
        </a>
      </footer>
    </div>
  );
};

export default Index;
