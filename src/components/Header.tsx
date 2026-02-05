import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/auas-hill-logo.png";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleCallNow = () => {
    window.location.href = "tel:+26461271350";
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 shadow-card backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <nav className="flex h-20 items-center justify-between lg:h-24">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center transition-opacity hover:opacity-80"
            aria-label="Auas Hills Practice - Home"
          >
            <img
              src={logo}
              alt="Auas Hills Practice"
              className={`h-20 w-auto lg:h-28 transition-all duration-300 ${
                isScrolled ? "" : "brightness-0 invert"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative font-medium transition-colors ${
                  isScrolled ? "text-foreground" : "text-primary-foreground"
                } ${
                  location.pathname === item.path
                    ? "after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-gold"
                    : "hover:text-gold"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button
              onClick={handleCallNow}
              className="bg-gradient-gold text-foreground hover:opacity-90 font-semibold px-6"
            >
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors ${
              isScrolled ? "text-foreground" : "text-primary-foreground"
            } hover:bg-gold/20`}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-96 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium py-2 transition-colors ${
                  isScrolled ? "text-foreground" : "text-primary-foreground"
                } ${
                  location.pathname === item.path
                    ? "text-gold"
                    : "hover:text-gold"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button
              onClick={handleCallNow}
              className="bg-gradient-gold text-foreground hover:opacity-90 font-semibold w-full mt-2"
            >
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
