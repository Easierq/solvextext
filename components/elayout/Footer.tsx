import Link from "next/link";
import { Logo } from "./logo";
import { useTranslation } from "react-i18next";

const navigationLinks = [
  { key: "about", href: "/about", defaultLabel: "About Us" },
  { key: "kiosk", href: "/kiosk", defaultLabel: "The Kiosk" },
  { key: "pricing", href: "/pricing", defaultLabel: "Pricing" },
];

const companyLinks = [
  { key: "terms", href: "/terms", defaultLabel: "Terms" },
  { key: "safety", href: "/safety", defaultLabel: "Safety Standards" },
  { key: "cookies", href: "/cookies", defaultLabel: "Cookies" },
  { key: "security", href: "/security", defaultLabel: "Security" },
];

// export function Footer() {
//   const { t, i18n } = useTranslation();
//   return (
//     <footer className="bg-blue-50 pt-20 pb-10 border-t border-blue-100/75 relative overflow-hidden">
//       <div className="absolute -bottom-10 left-0 w-full text-center pointer-events-none select-none overflow-hidden">
//         <h2 className="text-[28vw] font-black leading-none text-blue-200/20 tracking-tighter">
//           Oasis
//         </h2>
//       </div>
//       <div className="container mx-auto px-6">
//         <div className="grid lg:grid-cols-12 gap-20 mb-12 md:mb-24">
//           <div className="lg:col-span-5">
//             <Logo />
//             <p className="text-slate-600 text-[22px] font-medium leading-relaxed max-w-sm mt-4">
//               Defining the new standard of campus security and visitor
//               intelligence.
//             </p>
//           </div>

//           <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
//             <div>
//               <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-6">
//                 Navigation
//               </h4>
//               <ul className="space-y-4 text-slate-800 font-medium text-sm">
//                 <li className="hover:text-blue-500 transition-colors">
//                   <a href="/about">About Us</a>
//                 </li>
//                 <li className="hover:text-blue-500 transition-colors">
//                   <a href="/kiosk">The Kiosk</a>
//                 </li>
//                 <li className="hover:text-blue-500 transition-colors">
//                   <a href="/pricing">Pricing</a>
//                 </li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-6">
//                 Company
//               </h4>
//               <ul className="space-y-4 text-slate-800 font-medium text-sm">
//                 <li className="hover:text-blue-500 transition-colors">
//                   <a href="/terms">Terms</a>
//                 </li>
//                 <li className="hover:text-blue-500 transition-colors">
//                   <a href="/safety">Safety Standards</a>
//                 </li>
//                 <li className="hover:text-blue-500 transition-colors">
//                   <a href="/cookies">Cookies</a>
//                 </li>
//                 <li className="hover:text-blue-500 transition-colors">
//                   <a href="/security">Security</a>
//                 </li>
//               </ul>
//             </div>

//             {/* Updated Contact Section */}
//             <div className="">
//               <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-6">
//                 Inquiries
//               </h4>
//               <ul className="space-y-4 text-slate-800 font-medium text-sm">
//                 <li>
//                   <a
//                     href="tel:+1800OASIS"
//                     className="hover:text-blue-500 transition-colors block"
//                   >
//                     +1 (800) OASIS-SAFE
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="mailto:hello@oasis.io"
//                     className="hover:text-blue-500 transition-colors block"
//                   >
//                     hello@oasis.io
//                   </a>
//                 </li>
//                 <li className="text-slate-800 text-sm leading-relaxed pt-2">
//                   123 Security Plaza,
//                   <br />
//                   Silicon Valley, CA 94025
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col lg:flex-row justify-between items-center pt-6 border-t border-blue-100 text-[13px] font-medium text-slate-600">
//           <p>© {new Date().getFullYear()} OASIS SYSTEMS INTERNATIONAL</p>
//           <div className="flex flex-wrap justify-center gap-6 mt-4 lg:mt-0">
//             <Link
//               href="/privacy"
//               className="hover:text-slate-700 transition-colors"
//             >
//               Privacy Policy
//             </Link>

//             <Link
//               href="/terms"
//               className="hover:text-slate-700 transition-colors"
//             >
//               Terms of Service
//             </Link>

//             <Link
//               href="/cookies"
//               className="hover:text-slate-700 transition-colors"
//             >
//               Cookie Policy
//             </Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

export function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <footer className="bg-blue-50/20 pt-20 pb-10 border-t border-blue-100/75 relative overflow-hidden">
      <div className="absolute -bottom-10 left-0 w-full text-center pointer-events-none select-none overflow-hidden">
        <h2 className="text-[28vw] font-black leading-none text-blue-200/20 tracking-tighter">
          Oasis
        </h2>
      </div>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20 mb-12 md:mb-24">
          <div className="lg:col-span-5">
            <Logo />
            <p className="text-slate-600 text-[22px] font-medium leading-relaxed max-w-sm mt-4">
              {i18n?.exists?.("landing.footer.tagline")
                ? t("landing.footer.tagline")
                : "Defining the new standard of campus security and visitor intelligence."}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {/* Navigation Column */}
            <div>
              <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-6">
                {i18n?.exists?.("landing.footer.categories.navigation")
                  ? t("landing.footer.categories.navigation")
                  : "Navigation"}
              </h4>
              <ul className="space-y-4 text-slate-800 font-medium text-sm">
                {navigationLinks.map((link) => (
                  <li
                    key={link.key}
                    className="hover:text-blue-500 transition-colors"
                  >
                    <Link href={link.href}>
                      {i18n?.exists?.(`landing.footer.links.${link.key}`)
                        ? t(`landing.footer.links.${link.key}`)
                        : link.defaultLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-6">
                {i18n?.exists?.("landing.footer.categories.company")
                  ? t("landing.footer.categories.company")
                  : "Company"}
              </h4>
              <ul className="space-y-4 text-slate-800 font-medium text-sm">
                {companyLinks.map((link) => (
                  <li
                    key={link.key}
                    className="hover:text-blue-500 transition-colors"
                  >
                    <Link href={link.href}>
                      {i18n?.exists?.(`landing.footer.links.${link.key}`)
                        ? t(`landing.footer.links.${link.key}`)
                        : link.defaultLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inquiries Column */}
            <div>
              <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-6">
                {i18n?.exists?.("landing.footer.categories.inquiries")
                  ? t("landing.footer.categories.inquiries")
                  : "Inquiries"}
              </h4>
              <ul className="space-y-4 text-slate-800 font-medium text-sm">
                <li>
                  <a
                    href="tel:+18006274701"
                    className="hover:text-blue-500 transition-colors block"
                  >
                    +1 (800) OASIS-SAFE
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@oasisvms.com"
                    className="hover:text-blue-500 transition-colors block"
                  >
                    hello@oasisvms.com
                  </a>
                </li>
                <li className="text-slate-800 text-sm leading-relaxed pt-2">
                  {i18n?.exists?.("landing.footer.address") ? (
                    t("landing.footer.address")
                  ) : (
                    <>
                      123 Security Plaza,
                      <br />
                      Silicon Valley, CA 94025
                    </>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="flex flex-col lg:flex-row justify-between items-center pt-6 border-t border-blue-100 text-[13px] font-medium text-slate-600">
          <p>
            © {new Date().getFullYear()}{" "}
            {i18n?.exists?.("landing.footer.copyright")
              ? t("landing.footer.copyright")
              : "OASIS SYSTEMS INTERNATIONAL"}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2 lg:mt-0">
            <Link
              href="/privacy"
              className="hover:text-slate-700 transition-colors"
            >
              {i18n?.exists?.("landing.footer.legal.privacy")
                ? t("landing.footer.legal.privacy")
                : "Privacy Policy"}
            </Link>

            <Link
              href="/terms"
              className="hover:text-slate-700 transition-colors"
            >
              {i18n?.exists?.("landing.footer.legal.terms")
                ? t("landing.footer.legal.terms")
                : "Terms of Service"}
            </Link>

            <Link
              href="/cookies"
              className="hover:text-slate-700 transition-colors"
            >
              {i18n?.exists?.("landing.footer.legal.cookies")
                ? t("landing.footer.legal.cookies")
                : "Cookie Policy"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
