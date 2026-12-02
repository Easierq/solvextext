"use client";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Portfolio", href: "/gallery" },
    { name: "Contact", href: "/contact" },
    { name: "Get Free Quote", href: "/book" },
  ];

  const services = [
    { name: "Custom Furniture", href: "/services/furniture" },
    { name: "Kitchen Cabinets", href: "/services/cabinets" },
    { name: "Deck Building", href: "/services/decks" },
    { name: "Framing & Remodeling", href: "/services/framing" },
    { name: "Trim & Molding", href: "/services/trim" },
    { name: "Door & Window Installation", href: "/services/installation" },
  ];

  return (
    <footer className="bg-white text-slate-800">
      <div className="px-[4%] lg:px-[7%] mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div>
                <div className="text-xl font-bold text-brand">
                  CraftMaster Carpentry
                </div>
                <div className="text-xs text-gray-400">Since 1998</div>
              </div>
            </div>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Professional carpentry services you can trust. Licensed, insured, and committed to craftsmanship. Specializing in custom woodwork and renovations.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-secondary-800 hover:bg-slate-600 p-2 rounded-lg transition-colors"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="bg-secondary-800 hover:bg-slate-600 p-2 rounded-lg transition-colors"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="bg-secondary-800 hover:bg-slate-600 p-2 rounded-lg transition-colors"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-slate-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-slate-600 hover:text-slate-400 transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-slate-600 flex-shrink-0 mt-1" />
                <span className="text-slate-600">
                  456 Service Road
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-slate-600 flex-shrink-0" />
                <a
                  href="tel:5551234567"
                  className="text-slate-600 hover:text-slate-400 transition-colors"
                >
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-slate-600 flex-shrink-0" />
                <a
                  href="mailto:service@craftmastercarpentry.com"
                  className="text-slate-600 hover:text-slate-400 transition-colors"
                >
                  service@craftmastercarpentry.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-slate-600 flex-shrink-0 mt-1" />
                <span className="text-slate-600">
                  Mon-Fri: 7:00 AM - 7:00 PM
                  <br />
                  Sat: 8:00 AM - 5:00 PM
                  <br />
                  Sun: Closed
                  <br />
                  Emergency Service Available
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-600 text-sm">
              © {currentYear} CraftMaster Carpentry. All rights reserved. | Licensed & Insured.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link
                href="/privacy"
                className="text-slate-600 hover:text-brand transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-slate-600 hover:text-brand transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/careers"
                className="text-slate-600 hover:text-brand transition-colors"
              >
                Careers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}