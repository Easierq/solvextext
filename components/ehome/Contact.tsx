"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle,
  Calendar,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { showToast } from "@/store/uiStore";
import { useTranslation } from "react-i18next";

// 1. Define Zod Schema for Validation Rules
// const contactSchema = z.object({
//   schoolName: z
//     .string()
//     .min(2, { message: "Institution name must be at least 2 characters." }),
//   contactName: z
//     .string()
//     .min(2, { message: "Your identity name must be at least 2 characters." }),
//   email: z
//     .string()
//     .email({ message: "Please provide a valid terminal email address." }),
//   phone: z
//     .string()
//     .optional()
//     .refine((val) => !val || val.length >= 7, {
//       message: "Phone input must be a valid length if provided.",
//     }),
//   message: z
//     .string()
//     .min(10, { message: "Message must contain at least 10 characters." }),
// });

const contactSchema = z.object({
  schoolName: z
    .string()
    .min(2, { message: "landing.contact.errors.schoolName" }),
  contactName: z
    .string()
    .min(2, { message: "landing.contact.errors.contactName" }),
  email: z.string().email({ message: "landing.contact.errors.emailInvalid" }),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || val.length >= 7, {
      message: "landing.contact.errors.phoneInvalid",
    }),
  message: z.string().min(10, { message: "landing.contact.errors.message" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// const contactMethods = [
//   {
//     icon: Phone,
//     label: "Phone",
//     value: "1-800-OASIS-01",
//     href: "tel:18006274701",
//     color: "text-blue-600",
//     bg: "bg-blue-50",
//     border: "border-blue-100",
//   },
//   {
//     icon: Mail,
//     label: "Email",
//     value: "sales@oasisvms.com",
//     href: "mailto:sales@oasisvms.com",
//     color: "text-indigo-600",
//     bg: "bg-indigo-50",
//     border: "border-indigo-100",
//   },
//   {
//     icon: MessageSquare,
//     label: "Live Chat",
//     value: "Start a conversation",
//     href: "#",
//     color: "text-cyan-600",
//     bg: "bg-cyan-50",
//     border: "border-cyan-100",
//   },
// ];

const contactMethods = [
  {
    key: "phone",
    icon: Phone,
    label: "Phone",
    value: "1-800-OASIS-01",
    href: "tel:18006274701",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    key: "email",
    icon: Mail,
    label: "Email",
    value: "sales@oasisvms.com",
    href: "mailto:sales@oasisvms.com",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
  },
  {
    key: "chat",
    icon: MessageSquare,
    label: "Live Chat",
    value: "Start a conversation",
    href: "#",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
  },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const { t, i18n } = useTranslation();
  const { user } = useCurrentUser();
  // 2. Initialize React Hook Form with Zod Resolver
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      schoolName: "",
      contactName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  // 3. Execution Pipeline
  const onSubmit = async (data: ContactFormValues) => {
    setServerError(null);

    // 🔒 Client-side Identity Guard
    // if (!user) {
    //   showToast.error("Unauthorized: You must be logged in to send a message.");
    //   return;
    // }

    if (!user) {
      const authError = i18n?.exists?.("landing.contact.errors.unauthorized")
        ? t("landing.contact.errors.unauthorized")
        : "Unauthorized: You must be logged in to send a message.";
      showToast.error(authError);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      // if (!response.ok) {
      //   throw new Error(result.error || "Operational transmission rejected.");
      // }

      if (!response.ok) {
        throw new Error(
          result.error || "landing.contact.errors.transmissionRejected"
        );
      }

      // showToast.success("Message Transmitted Successfully");
      const successToast = i18n?.exists?.("landing.contact.toasts.success")
        ? t("landing.contact.toasts.success")
        : "Message Transmitted Successfully";
      showToast.success(successToast);

      setSubmitted(true);
      reset();

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err: any) {
      console.error(err);
      // setServerError(err.message || "Something went wrong. Please try again.");
      // showToast.error(err.message || "Failed to complete transmission");
      const fallbackMsg =
        err.message === "landing.contact.errors.transmissionRejected" &&
        i18n?.exists?.("landing.contact.errors.transmissionRejected")
          ? t("landing.contact.errors.transmissionRejected")
          : i18n?.exists?.("landing.contact.errors.fallback")
            ? t("landing.contact.errors.fallback")
            : "Something went wrong. Please try again.";

      setServerError(fallbackMsg);
      showToast.error(fallbackMsg);
    }
  };

  const getErrorMessage = (
    errorKey: string | undefined,
    defaultFallback: string
  ) => {
    if (!errorKey) return "";
    return i18n?.exists?.(errorKey) ? t(errorKey) : defaultFallback;
  };

  const inputCls =
    "w-full px-4 py-4 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 outline-none text-sm transition-all duration-200 disabled:opacity-60";

  const errorCls = "text-xs text-red-500 font-semibold mt-1 ml-1 block";

  return (
    <section
      id="contact"
      className="py-12 md:py-16 bg-blue-50 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          {/* Left Side Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-sm uppercase tracking-[0.3em] text-blue-600 font-bold mb-6">
                {i18n?.exists?.("landing.contact.eyebrow")
                  ? t("landing.contact.eyebrow")
                  : "Connect With Us"}
              </h2>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] text-slate-900 mb-8">
                {i18n?.exists?.("landing.contact.title") ? (
                  t("landing.contact.title")
                ) : (
                  <>
                    Elevate your <br />
                    <span className="text-slate-400 italic font-medium">
                      Front Desk.
                    </span>
                  </>
                )}
              </h3>
              <p className="text-slate-500 text-xl max-w-md leading-relaxed">
                {i18n?.exists?.("landing.contact.description")
                  ? t("landing.contact.description")
                  : "Ready to redefine school safety? Our team is ready to walk you through a custom demo."}
              </p>
            </div>

            {/* <div className="grid gap-4">
              {contactMethods.map((m, i) => {
                const Icon = m.icon;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-5 p-4 rounded-2xl border ${m.border} bg-white shadow-sm hover:shadow-md transition-all group`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl ${m.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-5 h-5 ${m.color}`} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        {m.label}
                      </p>
                      <a
                        href={m.href}
                        className="text-slate-500 text-sm hover:text-blue-600 transition-colors"
                      >
                        {m.value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div> */}

            <div className="grid gap-4">
              {contactMethods.map((m, i) => {
                const Icon = m.icon;
                const methodLabelPath = `landing.contact.methods.${m.key}.label`;
                const methodValuePath = `landing.contact.methods.${m.key}.value`;

                return (
                  <div
                    key={i}
                    className={`flex items-center gap-5 p-4 rounded-2xl border ${m.border} bg-white shadow-sm hover:shadow-md transition-all group`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl ${m.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-5 h-5 ${m.color}`} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        {i18n?.exists?.(methodLabelPath)
                          ? t(methodLabelPath)
                          : m.label}
                      </p>
                      <a
                        href={m.href}
                        className="text-slate-500 text-sm hover:text-blue-600 transition-colors"
                      >
                        {i18n?.exists?.(methodValuePath)
                          ? t(methodValuePath)
                          : m.value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-6 py-8 md:p-8 rounded-[2rem] bg-slate-900 text-white relative overflow-hidden shadow-2xl shadow-blue-900/20">
              <div className="absolute top-0 right-0 p-4">
                <Calendar className="w-12 h-12 text-white/10" />
              </div>
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-2">
                  {i18n?.exists?.("landing.contact.demoCard.title")
                    ? t("landing.contact.demoCard.title")
                    : "Schedule a Personal Demo"}
                </h4>
                <p className="text-slate-400 text-sm mb-6 max-w-[260px]">
                  {i18n?.exists?.("landing.contact.demoCard.description")
                    ? t("landing.contact.demoCard.description")
                    : "See the OASIS kiosk in action with a walkthrough tailored for your district."}
                </p>
                <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-6 font-bold">
                  {i18n?.exists?.("landing.contact.demoCard.btn")
                    ? t("landing.contact.demoCard.btn")
                    : "Book Demo Call →"}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right Side Card Frame */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-100 rounded-[2.5rem] p-6 py-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center text-center py-20"
                >
                  <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6">
                    <CheckCircle
                      className="w-10 h-10 text-green-500"
                      strokeWidth={3}
                    />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-2">
                    {i18n?.exists?.("landing.contact.successState.title")
                      ? t("landing.contact.successState.title")
                      : "Message Sent!"}
                  </h3>
                  <p className="text-slate-500">
                    {i18n?.exists?.("landing.contact.successState.description")
                      ? t("landing.contact.successState.description")
                      : "We'll reach out to your school within 24 hours."}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                          {i18n?.exists?.("landing.contact.fields.schoolName")
                            ? t("landing.contact.fields.schoolName")
                            : "School Name"}
                        </label>
                      </label>
                      <input
                        disabled={isSubmitting}
                        placeholder={
                          i18n?.exists?.(
                            "landing.contact.placeholders.schoolName"
                          )
                            ? t("landing.contact.placeholders.schoolName")
                            : "Lincoln Elementary"
                        }
                        className={inputCls}
                        {...register("schoolName")}
                      />
                      {errors.schoolName && (
                        <span className={errorCls}>
                          {getErrorMessage(
                            errors.schoolName.message,
                            "Institution name must be at least 2 characters."
                          )}
                        </span>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                        {i18n?.exists?.("landing.contact.fields.yourName")
                          ? t("landing.contact.fields.yourName")
                          : "Your Name"}
                      </label>
                      <input
                        disabled={isSubmitting}
                        placeholder={
                          i18n?.exists?.(
                            "landing.contact.placeholders.yourName"
                          )
                            ? t("landing.contact.placeholders.yourName")
                            : "John Doe"
                        }
                        className={inputCls}
                        {...register("contactName")}
                      />
                      {errors.contactName && (
                        <span className={errorCls}>
                          {getErrorMessage(
                            errors.contactName.message,
                            "Your identity name must be at least 2 characters."
                          )}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                      {i18n?.exists?.("landing.contact.fields.email")
                        ? t("landing.contact.fields.email")
                        : "Work Email"}
                    </label>
                    <input
                      type="email"
                      disabled={isSubmitting}
                      placeholder={
                        i18n?.exists?.("landing.contact.placeholders.email")
                          ? t("landing.contact.placeholders.email")
                          : "principal@school.edu"
                      }
                      className={inputCls}
                      {...register("email")}
                    />
                    {errors.email && (
                      <span className={errorCls}>
                        {getErrorMessage(
                          errors.email.message,
                          "Please provide a valid terminal email address."
                        )}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                      {i18n?.exists?.("landing.contact.fields.phone")
                        ? t("landing.contact.fields.phone")
                        : "Phone Number (Optional)"}
                    </label>
                    <input
                      type="tel"
                      disabled={isSubmitting}
                      placeholder="123-456-7890"
                      className={inputCls}
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <span className={errorCls}>
                        {getErrorMessage(
                          errors.phone.message,
                          "Phone input must be a valid length if provided."
                        )}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                      {i18n?.exists?.("landing.contact.fields.message")
                        ? t("landing.contact.fields.message")
                        : "Message"}
                    </label>
                    <textarea
                      disabled={isSubmitting}
                      rows={4}
                      placeholder={
                        i18n?.exists?.("landing.contact.placeholders.message")
                          ? t("landing.contact.placeholders.message")
                          : "How can we help secure your campus?"
                      }
                      className={`${inputCls} resize-none`}
                      {...register("message")}
                    />
                    {errors.message && (
                      <span className={errorCls}>
                        {getErrorMessage(
                          errors.message.message,
                          "Message must contain at least 10 characters."
                        )}
                      </span>
                    )}
                  </div>

                  {serverError && (
                    <p className="text-sm text-red-600 font-semibold bg-red-50 p-3 rounded-xl border border-red-100">
                      {serverError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg font-semibold lg:font-bold transition-all active:scale-[0.98] disabled:bg-blue-400"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5 mr-2" />
                    )}
                    {isSubmitting
                      ? i18n?.exists?.("landing.contact.submitBtn.loading")
                        ? t("landing.contact.submitBtn.loading")
                        : "Transmitting..."
                      : i18n?.exists?.("landing.contact.submitBtn.idle")
                        ? t("landing.contact.submitBtn.idle")
                        : "Send Inquiry"}
                  </Button>

                  <p className="text-center text-xs text-slate-400 pt-2">
                    {i18n?.exists?.("landing.contact.slaNote") ? (
                      t("landing.contact.slaNote")
                    ) : (
                      <>
                        Guaranteed response within{" "}
                        <span className="text-slate-900 font-bold">
                          1 business day.
                        </span>
                      </>
                    )}
                  </p>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
