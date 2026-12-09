"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
const PRIMARY = "#c8ff68";
const DARK = "#0b1d3a";

const services = [
  "Travaux électriques généraux",
  "Rénovation électrique",
  "Nouvelle installation",
  "Dépannage d’urgence 24h/24, 7j/7",
  "Domotique",
  "Éclairage et LED",
  "Vidéosurveillance et interphone",
  "Systèmes audio",
  "Autre",
];

const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[14px] text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-[#0b1d3a]";

/* CTA 5: Quote form */
export default function CtaQuoteForm() {
  const [sent, setSent] = useState(false);

  const [service, setService] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!service) return; // shadcn Select can't use native "required" reliably
    // TODO: send the form data (including `service`) to your API / email service
    setSent(true);
  };

  return (
    <section className="w-full bg-white md:px-6">
      <div
        className="mx-auto grid w-full bg-[#c8ff68] px-6 py-8 md:p-8 container text-[#0b1d3a] gap-10 rounded-none md:rounded-[40px] lg:grid-cols-2 lg:gap-16"
        // style={{
        //   background: PRIMARY,
        //   color: DARK,
        //   padding: "clamp(24px, 5vw, 80px)",
        // }}
      >
        {/* Left */}
        <div className="flex flex-col justify-between gap-10">
          <div>
            <p className="mb-5 text-[13px] font-semibold">Devis gratuit</p>
            <h2 className="text-[clamp(2.25rem,5.5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Dites-nous ce dont vous avez besoin.
            </h2>
            <p className="mt-5 max-w-[28rem] text-[15px] leading-relaxed">
              Remplissez le court formulaire et nous vous répondrons sous un
              jour ouvré, généralement bien plus rapidement.
            </p>
          </div>

          <ul className="space-y-3 text-[14px] font-medium">
            <li className="flex items-center gap-3">
              <Phone size={16} /> +32 491 73 56 03
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} /> info.athsterisk@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} /> Liège, Belgique
            </li>
          </ul>
        </div>

        {/* Form card */}
        <div className="rounded-[24px] bg-white p-5 shadow-xl md:p-8">
          {sent ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <span
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-full text-2xl"
                style={{ background: PRIMARY }}
              >
                ✓
              </span>
              <h3 className="text-2xl font-semibold">Merci !</h3>
              <p className="mt-2 max-w-xs text-sm text-slate-600">
                Nous avons bien reçu votre demande et vous contacterons très
                bientôt.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  className={field}
                  name="name"
                  placeholder="Votre nom"
                  required
                />
                <input
                  className={field}
                  name="phone"
                  type="tel"
                  placeholder="Numéro de téléphone"
                  required
                />
              </div>
              <input
                className={field}
                name="email"
                type="email"
                placeholder="Adresse e-mail"
              />
              {/* <select className={field} name="service" defaultValue="" required>
                <option value="" disabled>
                  What do you need?
                </option>
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select> */}
              <Select
                name="service"
                value={service}
                onValueChange={setService}
                required
              >
                <SelectTrigger
                  className={`${field} h-auto justify-between data-[placeholder]:text-slate-400 focus:ring-0 focus:ring-offset-0`}
                >
                  <SelectValue placeholder="De quoi avez-vous besoin ?" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-slate-200 bg-white">
                  {services.map((s) => (
                    <SelectItem
                      key={s}
                      value={s}
                      className="cursor-pointer text-[14px]"
                    >
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <textarea
                className={`${field} min-h-[110px] resize-none`}
                name="message"
                placeholder="Dites-nous-en un peu plus (facultatif)"
              />
              <button
                type="submit"
                className="inline-flex h-[54px] w-full items-center justify-center rounded-full text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
                style={{ background: DARK, color: PRIMARY }}
              >
                Envoyer ma demande
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
