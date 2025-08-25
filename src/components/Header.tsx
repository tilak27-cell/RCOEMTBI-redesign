import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl text-primary">RCOEM TBI</h1>
              <p className="text-xs text-muted-foreground">Technology Business Incubator</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#home" className="text-foreground hover:text-primary px-3 py-2 rounded-md transition-colors">
                Home
              </a>
              <a href="#about" className="text-foreground hover:text-primary px-3 py-2 rounded-md transition-colors">
                About
              </a>
              <a href="#programs" className="text-foreground hover:text-primary px-3 py-2 rounded-md transition-colors">
                Programs
              </a>
              <a href="#incubation" className="text-foreground hover:text-primary px-3 py-2 rounded-md transition-colors">
                Incubation
              </a>
              <a href="#events" className="text-foreground hover:text-primary px-3 py-2 rounded-md transition-colors">
                Events
              </a>
              <a href="#contact" className="text-foreground hover:text-primary px-3 py-2 rounded-md transition-colors">
                Contact
              </a>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button>Apply Now</Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={toggleMenu}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              <a href="#home" className="text-foreground hover:text-primary block px-3 py-2 rounded-md">
                Home
              </a>
              <a href="#about" className="text-foreground hover:text-primary block px-3 py-2 rounded-md">
                About
              </a>
              <a href="#programs" className="text-foreground hover:text-primary block px-3 py-2 rounded-md">
                Programs
              </a>
              <a href="#incubation" className="text-foreground hover:text-primary block px-3 py-2 rounded-md">
                Incubation
              </a>
              <a href="#events" className="text-foreground hover:text-primary block px-3 py-2 rounded-md">
                Events
              </a>
              <a href="#contact" className="text-foreground hover:text-primary block px-3 py-2 rounded-md">
                Contact
              </a>
              <div className="px-3 py-2">
                <Button className="w-full">Apply Now</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}