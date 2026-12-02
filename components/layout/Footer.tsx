// "use client";

// import React, { useState, useEffect } from "react";
// import {
//   Phone,
//   Mail,
//   MapPin,
//   Facebook,
//   Instagram,
//   Twitter,
//   Youtube,
//   Zap,
//   ShieldCheck,
//   Clock,
//   BadgeCheck,
//   ArrowUp,
//   ArrowRight,
//   MessageCircle,
// } from "lucide-react";
// import { Logo } from "./logo";
// import { SITE_NAME } from "@/lib/constants";

// // Country code + number, without "+" or spaces
// const WHATSAPP_NUMBER = "32491735603";

// const features = [
//   {
//     icon: Clock,
//     title: "24/7 emergency service",
//     text: "Always available",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Licensed and insured",
//     text: "Certified electricians",
//   },
//   {
//     icon: BadgeCheck,
//     title: "Free estimates",
//     text: "Clear, honest pricing",
//   },
//   {
//     icon: Zap,
//     title: "Quality guarantee",
//     text: "Safe, standards-compliant work",
//   },
// ];

// const socials = [
//   { icon: Facebook, label: "Facebook", href: "#" },
//   { icon: Instagram, label: "Instagram", href: "#" },
//   { icon: Twitter, label: "Twitter", href: "#" },
//   { icon: Youtube, label: "YouTube", href: "#" },
// ];

// const quickLinks = [
//   { name: "Home", href: "/" },
//   { name: "Services", href: "/services" },
//   { name: "Emergency repairs", href: "/" },
//   { name: "Certifications", href: "/" },
//   { name: "Blog", href: "/" },
//   { name: "Contact", href: "/contact" },
// ];

// const services = [
//   { label: "Residential wiring", href: "/" },
//   { label: "Commercial electrical", href: "/" },
//   { label: "Electrical panel upgrades", href: "/" },
//   { label: "Lighting installation", href: "/" },
//   { label: "Solaire et onduleurs", href: "/" },
//   { label: "Emergency repairs", href: "/" },
// ];

// const legalLinks = [
//   { label: "Privacy policy", href: "/privacy" },
//   { label: "Terms of use", href: "/terms" },
//   { label: "Cookie policy", href: "/cookies" },
// ];

// export const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 400);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleWhatsApp = () => {
//     const message = "Hello, I need an electrician. Please get back to me.";
//     const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
//     window.open(url, "_blank", "noopener,noreferrer");
//   };

//   const handleSubscribe = (e: React.FormEvent) => {
//     e.preventDefault();
//     // TODO : connecter au service de lettre d’information
//     setEmail("");
//   };

//   return (
//     <footer className="relative overflow-hidden">
//       <div className="bg-brand rounded-t-[48px] text-neutral-900">
//         <div className="relative container px-6 max-w-7xl mx-auto w-full pt-14">
//           {/* ── Grille principale ── */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14">
//             {/* Informations sur l’entreprise */}
//             <div className="lg:col-span-2">
//               <div className="mb-5">
//                 <Logo />
//               </div>
//               <p className="text-neutral-800 mb-6 leading-relaxed max-w-md">
//                 Safe, reliable electrical solutions for homes and businesses.
//                 From new installations to emergency repairs, our certified
//                 electricians power your everyday life with trusted quality.
//               </p>

//               {/* Réseaux sociaux */}
//               <div className="flex gap-3 mb-8">
//                 {socials.map(({ icon: Icon, label, href }) => (
//                   <a
//                     key={label}
//                     href={href}
//                     aria-label={label}
//                     className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-950 text-yellow-300 hover:bg-blue-900 hover:text-yellow-200 hover:-translate-y-1 transition-all"
//                   >
//                     <Icon className="h-5 w-5" />
//                   </a>
//                 ))}
//               </div>

//               {/* Lettre d’information */}
//               {/* <div>
//                 <h4 className="font-bold mb-3">
//                   Get electrical safety tips and special offers
//                 </h4>
//                 <form
//                   onSubmit={handleSubscribe}
//                   className="flex max-w-md items-center gap-2 rounded-2xl bg-white p-1.5 shadow-lg"
//                 >
//                   <input
//                     type="email"
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="Votre adresse e-mail"
//                     className="min-w-0 flex-1 bg-transparent px-4 py-2 text-neutral-900 placeholder-neutral-400 focus:outline-none"
//                   />
//                   <button
//                     type="submit"
//                     className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-2.5 font-semibold text-yellow-300 hover:bg-blue-900 transition-colors"
//                   >
//                     Subscribe
//                     <ArrowRight className="h-4 w-4" />
//                   </button>
//                 </form>
//               </div> */}
//             </div>

//             {/* Liens rapides */}
//             <div>
//               <h3 className="text-lg font-black mb-5">Quick links</h3>
//               <ul className="space-y-3">
//                 {quickLinks.map((link) => (
//                   <li key={link.name}>
//                     <a
//                       href={link.href}
//                       className="group inline-flex items-center gap-1 text-neutral-800 hover:text-black font-medium transition-colors"
//                     >
//                       <span className="h-0.5 w-0 bg-neutral-900 group-hover:w-3 transition-all" />
//                       {link.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Services */}
//             <div>
//               <h3 className="text-lg font-black mb-5">Our services</h3>
//               <ul className="space-y-3">
//                 {services.map((link) => (
//                   <li key={link.label}>
//                     <a
//                       href={link.href}
//                       className="group inline-flex items-center gap-1 text-neutral-800 hover:text-black font-medium transition-colors"
//                     >
//                       <span className="h-0.5 w-0 bg-neutral-900 group-hover:w-3 transition-all" />
//                       {link.label}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Coordonnées */}
//             <div>
//               <h3 className="text-lg font-black mb-5">Contact us</h3>
//               <ul className="space-y-4">
//                 <li className="flex items-center gap-3">
//                   {/* <Phone className="h-5 w-5 flex-shrink-0" /> */}
//                   <a
//                     href="tel:+32477350461"
//                     className="text-neutral-800 hover:text-black font-medium transition-colors"
//                   >
//                     +32 477 3504 6
//                   </a>
//                 </li>
//                 <li className="flex items-center gap-3">
//                   {/* <Mail className="h-5 w-5 flex-shrink-0" /> */}
//                   <a
//                     href={`mailto:support@${SITE_NAME.toLowerCase()}.com`}
//                     className="break-all text-neutral-800 hover:text-black font-medium transition-colors"
//                   >
//                     support@{SITE_NAME.toLowerCase()}.com
//                   </a>
//                 </li>
//               </ul>

//               <div className="mt-6">
//                 <h4 className="font-bold mb-2">Opening hours</h4>
//                 <div className="text-sm text-neutral-800 space-y-1">
//                   <p>Lun. - Ven. : 8 h 00 - 18 h 00</p>
//                   <p>Sam. : 9 h 00 - 16 h 00</p>
//                   <p className="font-bold">Urgences : 24 h/24, 7 j/7</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ── Barre inférieure ── */}
//       <div className="relative bg-blue-950">
//         <div className="px-6 max-w-7xl mx-auto w-full py-5">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-brand text-sm text-center md:text-left">
//               © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
//             </p>

//             <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
//               {legalLinks.map((link) => (
//                 <a
//                   key={link.label}
//                   href={link.href}
//                   className="text-brand hover:text-yellow-300 transition-colors"
//                 >
//                   {link.label}
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Zap,
  ShieldCheck,
  Clock,
  BadgeCheck,
  ArrowUp,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { Logo } from "./logo";
import { SITE_NAME } from "@/lib/constants";

// Indicatif pays + numéro, sans "+" ni espaces
const WHATSAPP_NUMBER = "32491735603";

const features = [
  {
    icon: Clock,
    title: "Dépannage 24 h/24, 7 j/7",
    text: "Toujours disponibles",
  },
  {
    icon: ShieldCheck,
    title: "Agréés et assurés",
    text: "Électriciens certifiés",
  },
  {
    icon: BadgeCheck,
    title: "Devis gratuits",
    text: "Des tarifs clairs et honnêtes",
  },
  {
    icon: Zap,
    title: "Garantie de qualité",
    text: "Travaux sûrs et conformes aux normes",
  },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

const quickLinks = [
  { name: "Accueil", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Dépannage d’urgence", href: "/" },
  { name: "Contact", href: "/contact" },
];

const services = [
  { label: "Câblage résidentiel", href: "/" },
  { label: "Électricité commerciale", href: "/" },
  { label: "Installation d’éclairage", href: "/" },
  { label: "Dépannage d’urgence", href: "/" },
];

// const legalLinks = [
//   { label: "Politique de confidentialité", href: "/privacy" },
//   { label: "Conditions d’utilisation", href: "/terms" },
//   { label: "Politique relative aux cookies", href: "/cookies" },
// ];
const legalLinks = [
  { label: "Conditions d’utilisation", href: "/" },
  { label: "Politique relative aux cookies", href: "/" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWhatsApp = () => {
    const message =
      "Bonjour, j’ai besoin d’un électricien. Merci de me recontacter.";
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO : connecter au service de lettre d’information
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden">
      <div className="bg-brand rounded-t-[48px] text-neutral-900">
        <div className="relative container px-6 max-w-7xl mx-auto w-full pt-14">
          {/* ── Grille principale ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14">
            {/* Informations sur l’entreprise */}
            <div className="lg:col-span-2">
              <div className="mb-5">
                <Logo />
              </div>
              <p className="text-neutral-800 mb-6 leading-relaxed max-w-md">
                Des solutions électriques sûres et fiables pour les particuliers
                et les entreprises. Des nouvelles installations aux dépannages
                d’urgence, nos électriciens certifiés alimentent votre quotidien
                avec une qualité digne de confiance.
              </p>

              {/* Réseaux sociaux */}
              <div className="flex gap-3 mb-8">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-950 text-yellow-300 hover:bg-blue-900 hover:text-yellow-200 hover:-translate-y-1 transition-all"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>

              {/* Lettre d’information */}
              {/* <div>
                <h4 className="font-bold mb-3">
                  Recevez des conseils de sécurité électrique et des offres spéciales
                </h4>
                <form
                  onSubmit={handleSubscribe}
                  className="flex max-w-md items-center gap-2 rounded-2xl bg-white p-1.5 shadow-lg"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre adresse e-mail"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-neutral-900 placeholder-neutral-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-2.5 font-semibold text-yellow-300 hover:bg-blue-900 transition-colors"
                  >
                    S’abonner
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div> */}
            </div>

            {/* Liens rapides */}
            <div>
              <h3 className="text-lg font-black mb-2 md:mb-5">Liens rapides</h3>
              <ul className="space-y-2 md:space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-neutral-800 hover:text-black font-medium transition-colors"
                    >
                      <span className="h-0.5 w-0 bg-neutral-900 group-hover:w-3 transition-all" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-black mb-5">Nos services</h3>
              <ul className="space-y-2 md:space-y-3">
                {services.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-neutral-800 hover:text-black font-medium transition-colors"
                    >
                      <span className="h-0.5 w-0 bg-neutral-900 group-hover:w-3 transition-all" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coordonnées */}
            <div>
              <h3 className="text-lg font-black mb-5">Contactez-nous</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 flex-shrink-0" />
                  <a
                    href="tel:+32491735603"
                    className="text-neutral-800 hover:text-black font-medium transition-colors"
                  >
                    +32 491 7356 03
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 flex-shrink-0" />
                  <a
                    href={`mailto:support@${SITE_NAME.toLowerCase()}.com`}
                    className="break-all text-neutral-800 hover:text-black font-medium transition-colors"
                  >
                    support@{SITE_NAME.toLowerCase()}.com
                  </a>
                </li>
              </ul>

              <div className="mt-6">
                <h4 className="font-bold mb-2">Heures d’ouverture</h4>
                <div className="text-sm text-neutral-800 space-y-1">
                  <p>Lun. - Ven. : 8 h 00 - 18 h 00</p>
                  <p>Sam. : 9 h 00 - 16 h 00</p>
                  <p className="font-bold">Urgences : 24 h/24, 7 j/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Barre inférieure ── */}
      <div className="relative bg-blue-950">
        <div className="px-6 max-w-7xl mx-auto w-full py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p className="text-brand text-sm text-center md:text-left">
              © {new Date().getFullYear()} {SITE_NAME}. Tous droits réservés.
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-brand hover:text-yellow-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
