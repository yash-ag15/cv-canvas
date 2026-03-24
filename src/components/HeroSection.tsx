import { FileText, ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative py-20 px-4 text-center overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <FileText className="w-4 h-4" />
          LaTeX CV Generator
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4">
          Craft Your Perfect
          <span className="block text-primary">Academic CV</span>
        </h1>
        
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
          Edit professional LaTeX templates directly in your browser. 
          Choose between 1-page or 2-page formats, customize, and download.
        </p>

        <a
          href="#editor"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          Start editing below
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
