import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import logo from "@/assets/auas-hill-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-grey-dark text-primary-foreground">
      <div className="container mx-auto px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & About */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="Auas Hills Practice"
                className="h-16 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 text-primary-foreground/80 leading-relaxed">
              Operated by Khomas Medical Centre, providing specialized frail care and 24/7 nursing services in Auas Hills Retirement Village, Windhoek.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-primary-foreground/80">Frail Care & Nursing</li>
              <li className="text-primary-foreground/80">Sub-Acute Facility</li>
              <li className="text-primary-foreground/80">GP Services</li>
              <li className="text-primary-foreground/80">Clinic Services</li>
              <li className="text-primary-foreground/80">Rehabilitation Programs</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <span className="text-primary-foreground/80">
                  Montreux Street, Auas View, Windhoek, Namibia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold shrink-0" />
                <a href="tel:+26461271350" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  +264 61 271 350
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold shrink-0" />
                <a href="tel:+26461271351" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  +264 61 271 351
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gold shrink-0" />
                <a href="mailto:info@auashillhospital.com.na" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  info@auashillhospital.com.na
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-gold shrink-0" />
                <span className="text-primary-foreground/80">
                  24/7 Care Available
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © {currentYear} Auas Hills Practice. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-sm">
              Operated by Khomas Medical Centre | Est. 2014
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
