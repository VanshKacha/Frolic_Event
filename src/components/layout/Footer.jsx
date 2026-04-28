import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <Zap className="h-5 w-5 text-primary" />
            <span>Frolic</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/events" className="hover:text-foreground transition-colors">Events</Link>
            <Link to="/winners" className="hover:text-foreground transition-colors">Winners</Link>
            <Link to="/login" className="hover:text-foreground transition-colors">Login</Link>
          </nav>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Frolic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
