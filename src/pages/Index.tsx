import { useState, useCallback, useRef, useEffect } from "react";
import posthog from "posthog-js";
import { FileText, Files, Printer, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import CVForm from "@/components/CVForm";
import CVPreview from "@/components/CVPreview";
import {
  defaultOnePageData,
  defaultTwoPageData,
  type CVData,
} from "@/data/cvTypes";

const tabs = [
  { id: "1page" as const, label: "1 Page CV", icon: FileText },
  { id: "2page" as const, label: "2 Page CV", icon: Files },
];

const STORAGE_KEYS = {
  "1page": "cv_one_page_data",
  "2page": "cv_two_page_data",
} as const;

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
    loadFromStorage(STORAGE_KEYS["1page"], defaultOnePageData),
  );
  const [twoPageData, setTwoPageData] = useState<CVData>(() =>
    loadFromStorage(STORAGE_KEYS["2page"], defaultTwoPageData),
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
    if (!window.confirm("Clear all data for this CV? This cannot be undone."))
      return;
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

    const isDefaultName =
      currentData.name === "Your Name Here" || !currentData.name.trim();
    if (!isDefaultName) {
      posthog.identify(currentData.name, {
        name: currentData.name,
        department: currentData.department,
        ugYear: currentData.ugYear,
      });
    }

    posthog.capture(
      activeTab === "1page"
        ? "one_page_cv_downloaded"
        : "two_page_cv_downloaded",
      {
        name: isDefaultName ? undefined : currentData.name,
        department: currentData.department,
        ugYear: currentData.ugYear,
      },
    );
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
  <base href="${window.location.origin}">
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
  });
  window.addEventListener('afterprint', function() {
    window.close();
  });
</script>
</body>
</html>`);
    win.document.close();
    win.addEventListener("afterprint", () => {
      toast.success("PDF saved successfully!");
    });
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-6 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Craft Your Perfect <span className="text-primary">Academic CV</span>
          </h1>
          <p>
            If you also want to rename your documents in college format
            <span> </span>
            <a
              href="https://prd-document-renamer-sgsits.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:text-primary/80"
            >
              Document Renamer
            </a>
          </p>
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
                  <Button
                    onClick={handleClear}
                    size="sm"
                    variant="outline"
                    className="gap-1.5 text-muted-foreground"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  className="max-w-[220px] text-center"
                >
                  Deletes all your filled-in details for this CV — including
                  anything you've saved. Can't be undone.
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
              <span className="text-xs font-mono text-muted-foreground">
                CV Preview
              </span>
            </div>

            <div className="h-[82vh] overflow-y-auto">
              <CVPreview
                data={currentData}
                type={activeTab}
                printRef={printRef}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-center gap-2 border-t border-border py-6 text-center text-sm text-muted-foreground">
        <span>Made by</span>
        <a
          href="https://www.linkedin.com/in/yash-agrawal15/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-foreground/80 transition-colors hover:text-primary"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center text-[#0A66C2]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
            </svg>
          </span>
          Yash Agrawal
        </a>
        <span className="mx-1 opacity-30">&amp;</span>
        <a
          href="https://www.linkedin.com/in/sahil1337/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-foreground/80 transition-colors hover:text-primary"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center text-[#0A66C2]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
            </svg>
          </span>
          Sahil Gupta
        </a>
      </footer>
    </div>
  );
};

export default Index;
