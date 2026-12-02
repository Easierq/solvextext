"use client";

import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const PRO_MONTHLY_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID!;
const PRO_YEARLY_PRICE_ID = process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID!;
const ENTERPRISE_MONTHLY_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_ENTERPRISE_MONTHLY_PRICE_ID!;
const ENTERPRISE_YEARLY_PRICE_ID =
  process.env.NEXT_PUBLIC_STRIPE_ENTERPRISE_YEARLY_PRICE_ID!;

const plans = [
  {
    key: "starter",
    name: "Starter",
    tier: "01",
    dbTier: "FREE",
    price: { monthly: 0, annual: 0 },
    description: "Essential tools for small-scale entry management.",
    features: ["100 visitors/mo", "Basic Kiosk", "Email Alerts", "30-day Logs"],
    cta: "Get Started",
    popular: false,
    priceIds: { monthly: "free_tier", annual: "free_tier" },
  },
  {
    key: "pro",
    name: "Professional",
    tier: "02",
    dbTier: "PRO",
    price: { monthly: 19, annual: 165 },
    description: "The industry standard for modern campus operations.",
    features: [
      "Unlimited Access",
      "Badge Printing",
      "Real-time Tracking",
      "Custom Branding",
      "Priority Support",
      "Emergency Reports",
    ],
    cta: "Upgrade to Pro",
    popular: true,
    priceIds: { monthly: PRO_MONTHLY_PRICE_ID, annual: PRO_YEARLY_PRICE_ID },
  },
  {
    key: "enterprise",
    name: "Enterprise",
    tier: "03",
    dbTier: "ENTERPRISE",
    price: { monthly: 27, annual: 220 },
    description: "Full-scale governance for multi-site districts.",
    features: [
      "District Sync",
      "SSO/SAML",
      "API Access",
      "Background Checks",
      "24/7 Phone Support",
      "Unlimited Retention",
    ],
    cta: "Secure Access",
    popular: false,
    priceIds: {
      monthly: ENTERPRISE_MONTHLY_PRICE_ID,
      annual: ENTERPRISE_YEARLY_PRICE_ID,
    },
  },
];

// export function Pricing() {
//   const router = useRouter();
//   const { user, loading: authLoading } = useCurrentUser();
//   const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
//     "monthly"
//   );
//   const [checkoutLoadingId, setCheckoutLoadingId] = useState<string | null>(
//     null
//   );

//   // Safely traverse user -> school -> plan from your database schema relation mapping
//   const schoolCurrentPlan = user?.school?.plan ?? "FREE";

//   const handlePlanAction = async (
//     planDbTier: string,
//     priceIds: { monthly: string; annual: string }
//   ) => {
//     if (authLoading) return;

//     if (!user) {
//       router.push(
//         `/login?callbackUrl=/admin/settings&plan=${planDbTier.toLowerCase()}`
//       );
//       return;
//     }

//     // Protect active subcriptions from duplicate checkouts using school model properties
//     if (
//       schoolCurrentPlan !== "FREE" &&
//       (schoolCurrentPlan === planDbTier || planDbTier !== "FREE")
//     ) {
//       try {
//         setCheckoutLoadingId("portal");
//         const res = await fetch("/api/stripe/portal", { method: "POST" });
//         const data = await res.json();
//         if (data.url) window.location.href = data.url;
//       } catch (err) {
//         console.error("Failed to redirect to billing portal:", err);
//       } finally {
//         setCheckoutLoadingId(null);
//       }
//       return;
//     }

//     const targetPriceId =
//       billingCycle === "monthly" ? priceIds.monthly : priceIds.annual;

//     if (targetPriceId === "free_tier") {
//       router.push("/admin/settings");
//       return;
//     }

//     try {
//       setCheckoutLoadingId(targetPriceId);
//       const res = await fetch("/api/stripe/checkout", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ priceId: targetPriceId }),
//       });
//       const data = await res.json();
//       if (data.url) {
//         window.location.href = data.url;
//       }
//     } catch (err) {
//       console.error("Stripe gateway initialization error:", err);
//     } finally {
//       setCheckoutLoadingId(null);
//     }
//   };

//   return (
//     <section id="pricing" className="py-12 bg-blue-50 relative overflow-hidden">
//       {/* ── Background Grid (Light Mode) ── */}
//       <div className="absolute inset-0 opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:80px_80px]" />
//       </div>

//       <div className="relative z-10 container mx-auto px-6">
//         {/* ── Header ── */}
//         <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
//           <motion.h3
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.1 }}
//             className="text-4xl md:text-6xl font-bold tracking-tighter leading-[0.9]"
//           >
//             Pricing <span className="text-slate-400 italic">Plans.</span>
//           </motion.h3>

//           <motion.div className="flex flex-col items-start lg:items-end gap-6">
//             <div className="inline-flex p-1.5 bg-white border border-slate-200 rounded-full shadow-sm">
//               {(["monthly", "annual"] as const).map((cycle) => (
//                 <button
//                   key={cycle}
//                   onClick={() => setBillingCycle(cycle)}
//                   className={cn(
//                     "px-10 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
//                     billingCycle === cycle
//                       ? "bg-slate-900 text-white shadow-lg"
//                       : "text-slate-400 hover:text-slate-900"
//                   )}
//                 >
//                   {cycle}
//                 </button>
//               ))}
//             </div>
//           </motion.div>
//         </div>

//         {/* ── Plans Grid (Bento Style) ── */}
//         <div className="grid lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 overflow-hidden rounded-3xl shadow-2xl shadow-blue-900/5">
//           {plans.map((plan, index) => {
//             const currentPlanPriceId =
//               billingCycle === "monthly"
//                 ? plan.priceIds.monthly
//                 : plan.priceIds.annual;
//             const isCurrentPlan = schoolCurrentPlan === plan.dbTier;
//             const isButtonSpinning =
//               checkoutLoadingId === currentPlanPriceId ||
//               (checkoutLoadingId === "portal" && isCurrentPlan);

//             let buttonText = plan.cta;
//             if (isCurrentPlan && schoolCurrentPlan !== "FREE") {
//               buttonText = "Your Current Plan";
//             } else if (schoolCurrentPlan !== "FREE" && plan.dbTier !== "FREE") {
//               buttonText =
//                 schoolCurrentPlan === "PRO" && plan.dbTier === "ENTERPRISE"
//                   ? "Upgrade Tier"
//                   : "Manage Billing";
//             }

//             return (
//               <motion.div
//                 key={plan.name}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//                 className={cn(
//                   "relative group bg-white p-10 px-6 lg:p-14 flex flex-col transition-all duration-500",
//                   plan.popular && "bg-blue-50/30 lg:z-10"
//                 )}
//               >
//                 {/* Popular Marker */}
//                 {plan.popular && (
//                   <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-600" />
//                 )}

//                 <div className="flex justify-between items-start mb-8 md:mb-16">
//                   <div>
//                     <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">
//                       {plan.name}
//                     </h3>
//                     <p className="mt-3 text-slate-500 text-xs font-bold uppercase tracking-widest">
//                       {plan.tier}
//                     </p>
//                   </div>
//                   {plan.popular && (
//                     <Sparkles className="size-5 text-blue-600" />
//                   )}
//                 </div>

//                 <div className="mb-8 md:mb-12">
//                   <div className="flex items-baseline gap-1">
//                     <span className="text-5xl sm:text-7xl font-black text-slate-900 tracking-tighter">
//                       $
//                       {billingCycle === "monthly"
//                         ? plan.price.monthly
//                         : Math.floor(plan.price.annual / 12)}
//                     </span>
//                     <span className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">
//                       /mo
//                     </span>
//                   </div>
//                   <p className="mt-6 text-slate-600 text-sm leading-relaxed font-medium italic">
//                     — {plan.description}
//                   </p>
//                 </div>

//                 <ul className="space-y-5 mb-16">
//                   {plan.features.map((feature) => (
//                     <li
//                       key={feature}
//                       className="flex items-center gap-4 group/item"
//                     >
//                       <div className="size-1.5 rounded-full bg-slate-200 group-hover/item:bg-blue-600 transition-colors" />
//                       <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover/item:text-slate-900 transition-colors">
//                         {feature}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>

//                 <Button
//                   onClick={() => handlePlanAction(plan.dbTier, plan.priceIds)}
//                   disabled={
//                     authLoading ||
//                     checkoutLoadingId !== null ||
//                     (isCurrentPlan && schoolCurrentPlan !== "FREE")
//                   }
//                   className={cn(
//                     "mt-auto w-full h-16 rounded-none font-black uppercase tracking-[0.3em] text-[10px] transition-all",
//                     isCurrentPlan && schoolCurrentPlan !== "FREE"
//                       ? "bg-slate-100 text-slate-400 border border-slate-200 shadow-none cursor-not-allowed"
//                       : plan.popular
//                         ? "bg-blue-600 text-white hover:bg-slate-900"
//                         : "bg-slate-900 text-white hover:bg-blue-600"
//                   )}
//                 >
//                   {isButtonSpinning ? "Connecting Gateway..." : buttonText}
//                 </Button>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>

//       <style jsx>{`
//         .stroke-text {
//           -webkit-text-stroke: 1px rgb(37 99 235 / 0.3);
//         }
//       `}</style>
//     </section>
//   );
// }

// with translation

export function Pricing() {
  const router = useRouter();
  const { user, loading: authLoading } = useCurrentUser();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
    "monthly"
  );
  const [checkoutLoadingId, setCheckoutLoadingId] = useState<string | null>(
    null
  );
  const { t, i18n } = useTranslation();

  const schoolCurrentPlan = user?.school?.plan ?? "FREE";

  const handlePlanAction = async (
    planDbTier: string,
    priceIds: { monthly: string; annual: string }
  ) => {
    if (authLoading) return;

    if (!user) {
      router.push(
        `/login?callbackUrl=/admin/settings&plan=${planDbTier.toLowerCase()}`
      );
      return;
    }

    if (
      schoolCurrentPlan !== "FREE" &&
      (schoolCurrentPlan === planDbTier || planDbTier !== "FREE")
    ) {
      try {
        setCheckoutLoadingId("portal");
        const res = await fetch("/api/stripe/portal", { method: "POST" });
        const data = await res.json();
        if (data.url) window.location.href = data.url;
      } catch (err) {
        console.error("Failed to redirect to billing portal:", err);
      } finally {
        setCheckoutLoadingId(null);
      }
      return;
    }

    const targetPriceId =
      billingCycle === "monthly" ? priceIds.monthly : priceIds.annual;

    if (targetPriceId === "free_tier") {
      router.push("/admin/settings");
      return;
    }

    try {
      setCheckoutLoadingId(targetPriceId);
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: targetPriceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error("Stripe gateway initialization error:", err);
    } finally {
      setCheckoutLoadingId(null);
    }
  };

  return (
    <section id="pricing" className="py-12 bg-blue-50 relative overflow-hidden">
      {/* ── Background Grid ── */}
      <div className="absolute inset-0 opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* ── Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 md:gap-12 mb-10 md:mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter leading-[0.9] text-slate-900"
          >
            {i18n?.exists?.("landing.pricing.title") ? (
              t("landing.pricing.title")
            ) : (
              <>
                Pricing <span className="text-slate-400 italic">Plans.</span>
              </>
            )}
          </motion.h3>

          <motion.div className="flex flex-col items-start lg:items-end gap-6">
            <div className="inline-flex p-1.5 bg-white border border-slate-200 rounded-full shadow-sm">
              {(["monthly", "annual"] as const).map((cycle) => {
                const billingCyclePath = `landing.pricing.billingCycle.${cycle}`;
                return (
                  <button
                    key={cycle}
                    onClick={() => setBillingCycle(cycle)}
                    className={cn(
                      "px-10 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
                      billingCycle === cycle
                        ? "bg-slate-900 text-white shadow-lg"
                        : "text-slate-400 hover:text-slate-900"
                    )}
                  >
                    {i18n?.exists?.(billingCyclePath)
                      ? t(billingCyclePath)
                      : cycle}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Plans Grid ── */}
        <div className="grid lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 overflow-hidden rounded-3xl shadow-2xl shadow-blue-900/5">
          {plans.map((plan, index) => {
            const currentPlanPriceId =
              billingCycle === "monthly"
                ? plan.priceIds.monthly
                : plan.priceIds.annual;
            const isCurrentPlan = schoolCurrentPlan === plan.dbTier;
            const isButtonSpinning =
              checkoutLoadingId === currentPlanPriceId ||
              (checkoutLoadingId === "portal" && isCurrentPlan);

            // Setup direct translation reference paths
            const namePath = `landing.pricing.plans.${plan.key}.name`;
            const descPath = `landing.pricing.plans.${plan.key}.description`;
            const ctaPath = `landing.pricing.plans.${plan.key}.cta`;

            let buttonText = i18n?.exists?.(ctaPath) ? t(ctaPath) : plan.cta;
            if (isCurrentPlan && schoolCurrentPlan !== "FREE") {
              buttonText = i18n?.exists?.("landing.pricing.actions.currentPlan")
                ? t("landing.pricing.actions.currentPlan")
                : "Your Current Plan";
            } else if (schoolCurrentPlan !== "FREE" && plan.dbTier !== "FREE") {
              if (schoolCurrentPlan === "PRO" && plan.dbTier === "ENTERPRISE") {
                buttonText = i18n?.exists?.(
                  "landing.pricing.actions.upgradeTier"
                )
                  ? t("landing.pricing.actions.upgradeTier")
                  : "Upgrade Tier";
              } else {
                buttonText = i18n?.exists?.(
                  "landing.pricing.actions.manageBilling"
                )
                  ? t("landing.pricing.actions.manageBilling")
                  : "Manage Billing";
              }
            }

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative group bg-white p-10 px-6 lg:p-14 flex flex-col transition-all duration-500",
                  plan.popular && "bg-blue-50/30 lg:z-10"
                )}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-600" />
                )}

                <div className="flex justify-between items-start mb-8 md:mb-16">
                  <div>
                    <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">
                      {i18n?.exists?.(namePath) ? t(namePath) : plan.name}
                    </h3>
                    <p className="mt-3 text-slate-500 text-xs font-bold uppercase tracking-widest">
                      {plan.tier}
                    </p>
                  </div>
                  {plan.popular && (
                    <Sparkles className="size-5 text-blue-600" />
                  )}
                </div>

                <div className="mb-8 md:mb-12">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl sm:text-7xl font-black text-slate-900 tracking-tighter">
                      $
                      {billingCycle === "monthly"
                        ? plan.price.monthly
                        : Math.floor(plan.price.annual / 12)}
                    </span>
                    <span className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">
                      {i18n?.exists?.("landing.pricing.perMonth")
                        ? t("landing.pricing.perMonth")
                        : "/mo"}
                    </span>
                  </div>
                  <p className="mt-6 text-slate-600 text-sm leading-relaxed font-medium italic">
                    {i18n?.exists?.(descPath) ? t(descPath) : plan.description}
                  </p>
                </div>

                <ul className="space-y-5 mb-16">
                  {plan.features.map((feature, fIndex) => {
                    const featurePath = `landing.pricing.plans.${plan.key}.features.${fIndex}`;
                    return (
                      <li
                        key={fIndex}
                        className="flex items-center gap-4 group/item"
                      >
                        <div className="size-1.5 rounded-full bg-slate-200 group-hover/item:bg-blue-600 transition-colors" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 group-hover/item:text-slate-900 transition-colors">
                          {i18n?.exists?.(featurePath)
                            ? t(featurePath)
                            : feature}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <Button
                  onClick={() => handlePlanAction(plan.dbTier, plan.priceIds)}
                  disabled={
                    authLoading ||
                    checkoutLoadingId !== null ||
                    (isCurrentPlan && schoolCurrentPlan !== "FREE")
                  }
                  className={cn(
                    "mt-auto w-full h-16 rounded-none font-black uppercase tracking-[0.3em] text-[10px] transition-all",
                    isCurrentPlan && schoolCurrentPlan !== "FREE"
                      ? "bg-slate-100 text-slate-400 border border-slate-200 shadow-none cursor-not-allowed"
                      : plan.popular
                        ? "bg-blue-600 text-white hover:bg-slate-900"
                        : "bg-slate-900 text-white hover:bg-blue-600"
                  )}
                >
                  {isButtonSpinning
                    ? i18n?.exists?.("landing.pricing.actions.loading")
                      ? t("landing.pricing.actions.loading")
                      : "Connecting Gateway..."
                    : buttonText}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
