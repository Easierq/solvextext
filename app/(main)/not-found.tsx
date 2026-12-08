// import Link from "next/link";

// const PRIMARY = "#c8ff68";
// const DARK = "#0b1d3a";

// // Place this file at app/not-found.tsx
// export default function NotFound() {
//   return (
//     <main
//       className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
//       style={{ background: PRIMARY, color: DARK }}
//     >
//       <style>{`
//         @keyframes nf-flicker {
//           0%, 18%, 22%, 62%, 66%, 100% { opacity: 1; }
//           20%, 64% { opacity: 0.25; }
//           21%, 65% { opacity: 0.8; }
//           63% { opacity: 0.4; }
//         }
//         @keyframes nf-float {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-10px); }
//         }
//         .nf-flicker { animation: nf-flicker 4.5s infinite; }
//         .nf-float { animation: nf-float 5s ease-in-out infinite; }
//         @media (prefers-reduced-motion: reduce) {
//           .nf-flicker, .nf-float { animation: none; }
//         }
//       `}</style>

//       {/* Background decoration */}
//       {/* <div
//         aria-hidden
//         className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full"
//         style={{
//           background: "radial-gradient(circle, #f6ffd8 0%, transparent 70%)",
//         }}
//       />
//       <div
//         aria-hidden
//         className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[520px] w-[520px] rounded-full opacity-50"
//         style={{
//           background: "radial-gradient(circle, #8fdc2a 0%, transparent 70%)",
//         }}
//       />
//       <div
//         aria-hidden
//         className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
//         style={{
//           backgroundImage: `radial-gradient(${DARK} 1px, transparent 1px)`,
//           backgroundSize: "28px 28px",
//         }}
//       /> */}

//       {/* 4 [bulb] 4 */}
//       <div
//         className="nf-float flex items-center justify-center font-semibold leading-none tracking-[-0.06em]"
//         style={{ fontSize: "clamp(7rem, 26vw, 20rem)" }}
//         aria-label="404"
//       >
//         <span>4</span>

//         {/* The 0 is a flickering light bulb */}
//         <span
//           className="relative mx-[0.02em] inline-flex items-center justify-center"
//           style={{ width: "0.62em", height: "0.8em" }}
//           aria-hidden
//         >
//           <svg viewBox="0 0 100 130" className="h-full w-full overflow-visible">
//             {/* glow */}
//             <circle
//               className="nf-flicker"
//               cx="50"
//               cy="48"
//               r="52"
//               fill="#fffbe0"
//               opacity="0.65"
//             />
//             {/* glass */}
//             <path
//               d="M50 6C27 6 10 23 10 46c0 14 7 24 15 33 4 5 6 9 6 15v6h38v-6c0-6 2-10 6-15 8-9 15-19 15-33C90 23 73 6 50 6Z"
//               fill={DARK}
//             />
//             {/* bolt */}
//             {/* <path
//               className="nf-flicker"
//               d="M56 18 33 56h16l-5 28 26-42H53l3-24Z"
//               fill={PRIMARY}
//             /> */}
//             {/* base */}
//             <rect x="32" y="102" width="36" height="9" rx="3" fill={DARK} />
//             <rect x="37" y="113" width="26" height="8" rx="3" fill={DARK} />
//           </svg>
//         </span>

//         <span>4</span>
//       </div>

//       {/* Copy */}
//       <h1 className="mt-6 max-w-[18ch] text-[clamp(1.75rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
//         Page not yet developed.
//       </h1>
//       <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed md:text-[17px]">
//         The page you are looking for is not yet developed.
//       </p>

//       {/* Actions */}
//       <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
//         <Link
//           href="/"
//           className="inline-flex h-[54px] items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
//           style={{ background: DARK, color: PRIMARY }}
//         >
//           <svg
//             width="16"
//             height="16"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             aria-hidden
//           >
//             <path d="M3 11.5 12 4l9 7.5M5 10v10h14V10" />
//           </svg>
//           Back to homepage
//         </Link>
//         <Link
//           href="/contact"
//           className="inline-flex h-[54px] items-center justify-center rounded-full border px-8 text-[15px] font-semibold transition-colors duration-300 hover:bg-[#0b1d3a] hover:text-[#c8ff68]"
//           style={{ borderColor: `${DARK}66` }}
//         >
//           Contact us
//         </Link>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";

const PRIMARY = "#c8ff68";
const DARK = "#0b1d3a";

// Place this file at app/not-found.tsx
export default function NotFound() {
  return (
    <main
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
      style={{ background: PRIMARY, color: DARK }}
    >
      <style>{`
        @keyframes nf-flicker {
          0%, 18%, 22%, 62%, 66%, 100% { opacity: 1; }
          20%, 64% { opacity: 0.25; }
          21%, 65% { opacity: 0.8; }
          63% { opacity: 0.4; }
        }
        @keyframes nf-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .nf-flicker { animation: nf-flicker 4.5s infinite; }
        .nf-float { animation: nf-float 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .nf-flicker, .nf-float { animation: none; }
        }
      `}</style>

      {/* Background decoration */}
      {/* <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full"
        style={{
          background: "radial-gradient(circle, #f6ffd8 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[520px] w-[520px] rounded-full opacity-50"
        style={{
          background: "radial-gradient(circle, #8fdc2a 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(${DARK} 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      /> */}

      {/* 4 [bulb] 4 */}
      <div
        className="nf-float flex items-center justify-center font-semibold leading-none tracking-[-0.06em]"
        style={{ fontSize: "clamp(7rem, 26vw, 20rem)" }}
        aria-label="404"
      >
        <span>4</span>

        {/* The 0 is a flickering light bulb */}
        <span
          className="relative mx-[0.02em] inline-flex items-center justify-center"
          style={{ width: "0.62em", height: "0.8em" }}
          aria-hidden
        >
          <svg viewBox="0 0 100 130" className="h-full w-full overflow-visible">
            {/* glow */}
            <circle
              className="nf-flicker"
              cx="50"
              cy="48"
              r="52"
              fill="#fffbe0"
              opacity="0.65"
            />
            {/* glass */}
            <path
              d="M50 6C27 6 10 23 10 46c0 14 7 24 15 33 4 5 6 9 6 15v6h38v-6c0-6 2-10 6-15 8-9 15-19 15-33C90 23 73 6 50 6Z"
              fill={DARK}
            />
            {/* bolt */}
            {/* <path
              className="nf-flicker"
              d="M56 18 33 56h16l-5 28 26-42H53l3-24Z"
              fill={PRIMARY}
            /> */}
            {/* base */}
            <rect x="32" y="102" width="36" height="9" rx="3" fill={DARK} />
            <rect x="37" y="113" width="26" height="8" rx="3" fill={DARK} />
          </svg>
        </span>

        <span>4</span>
      </div>

      {/* Copy */}
      <h1 className="mt-6 max-w-[18ch] text-[clamp(1.75rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
        Page pas encore développée.
      </h1>
      <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed md:text-[17px]">
        La page que vous recherchez n’est pas encore développée.
      </p>

      {/* Actions */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-[54px] items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
          style={{ background: DARK, color: PRIMARY }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M3 11.5 12 4l9 7.5M5 10v10h14V10" />
          </svg>
          Retour à l’accueil
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-[54px] items-center justify-center rounded-full border px-8 text-[15px] font-semibold transition-colors duration-300 hover:bg-[#0b1d3a] hover:text-[#c8ff68]"
          style={{ borderColor: `${DARK}66` }}
        >
          Nous contacter
        </Link>
      </div>
    </main>
  );
}
