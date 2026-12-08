// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";

// export default function Loader() {
//   const [visible, setVisible] = useState(true);
//   const [fade, setFade] = useState(false);

//   useEffect(() => {
//     document.body.style.overflow = "hidden";

//     const fadeTimer = setTimeout(() => setFade(true), 2000); // start fade
//     const hideTimer = setTimeout(() => {
//       setVisible(false); // remove from DOM
//       document.body.style.overflow = "";
//     }, 2800);

//     return () => {
//       clearTimeout(fadeTimer);
//       clearTimeout(hideTimer);
//       document.body.style.overflow = "";
//     };
//   }, []);

//   if (!visible) return null;

//   return (
//     <div
//       className={`fixed inset-0 z-[9999] flex h-screen w-screen items-center justify-center bg-white transition-opacity duration-700 ${
//         fade ? "opacity-0" : "opacity-100"
//       }`}
//     >
//       <div className="flex flex-col items-center gap-4">
//         <Image
//           src="/logo-black.svg"
//           alt="logo"
//           width={100}
//           height={100}
//           className="h-auto"
//         />
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const STAR_PATH =
  "M4252.209-13.333h65.273l5.988,50.023L4303.71,75.552l27.546-25.111,55.093-13.751,22.157,62.18L4360.6,118.6l-43.115-7.175,37.727,20.926,31.14,46.037-55.093,40.656-40.122-40.656-7.187-40.058-7.785,40.058-38.325,40.656-58.087-40.656,28.146-46.037,40.721-17.937L4207.9,118.6,4154,95.282l22.756-62.18L4231.85,45.06l33.534,30.492-19.762-35.275Z";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const fadeTimer = setTimeout(() => setFade(true), 2800); // start fade
    const hideTimer = setTimeout(() => {
      setVisible(false); // remove from DOM
      document.body.style.overflow = "";
    }, 3500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex h-screen w-screen items-center justify-center bg-white transition-opacity duration-700 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 288 288"
        width={120}
        height={120}
        aria-label="logo"
        initial={{ scale: 0.9 }}
        animate={{ scale: [0.9, 1, 1.04, 1] }}
        transition={{ duration: 2.6, ease: "easeInOut" }}
      >
        {/* Circle pops in */}
        <motion.circle
          cx="144"
          cy="144"
          r="144"
          fill="#000"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease }}
        />

        {/* Star draws itself, then fills */}
        <motion.path
          d={STAR_PATH}
          transform="translate(-4136.948 41.347)"
          stroke="#fff"
          strokeWidth={3}
          strokeLinejoin="round"
          fill="#fff"
          initial={{ pathLength: 0, fillOpacity: 0 }}
          animate={{ pathLength: 1, fillOpacity: 1 }}
          transition={{
            pathLength: { delay: 0.5, duration: 1.4, ease: "easeInOut" },
            fillOpacity: { delay: 1.7, duration: 0.7, ease: "easeOut" },
          }}
        />
      </motion.svg>
    </div>
  );
}
