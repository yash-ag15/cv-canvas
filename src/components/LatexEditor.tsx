import { useState, useCallback } from "react";
import { Copy, Check, Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface LatexEditorProps {
  defaultValue: string;
  label: string;
}

const LatexEditor = ({ defaultValue, label }: LatexEditorProps) => {
  const [value, setValue] = useState(defaultValue);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success("LaTeX code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }, [value]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([value], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${label.toLowerCase().replace(/\s+/g, "_")}_cv.tex`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("LaTeX file downloaded!");
  }, [value, label]);

  const handleReset = useCallback(() => {
    setValue(defaultValue);
    toast.info("Template reset to default.");
  }, [defaultValue]);

  const lineCount = value.split("\n").length;

  return (
    <div className="rounded-xl border border-border overflow-hidden shadow-sm">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-muted border-b border-border">
        <span className="text-xs font-mono text-muted-foreground">
          {label}.tex — {lineCount} lines
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
          >
            {copied ? (
              <Check className="w-3 h-3 mr-1 text-green-500" />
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
            Download .tex
          </Button>
        </div>
      </div>

      {/* Editor */}
      <div className="relative">
        <div className="flex">
          {/* Line numbers */}
          <div
            className="select-none text-right pr-3 pl-3 py-6 text-xs font-mono leading-relaxed bg-editor-gutter text-muted-foreground border-r border-border overflow-hidden"
            aria-hidden="true"
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="editor-textarea flex-1"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
};

export default LatexEditor;
