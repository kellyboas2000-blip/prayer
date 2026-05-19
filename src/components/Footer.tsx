export default function Footer() {
  return (
    <footer className="bg-white border-t border-border py-8 mb-16 md:mb-0">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h3 className="text-primary font-black tracking-tighter mb-2">FAITHBUILDER</h3>
        <p className="text-[10px] font-black uppercase text-foreground/40 tracking-widest">
          Iron sharpens iron, so one person sharpens another.
        </p>
        <div className="mt-4 pt-4 border-t border-border text-[8px] font-black uppercase text-foreground/20 tracking-[0.2em]">
          &copy; {new Date().getFullYear()} FaithBuilder Journey. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
