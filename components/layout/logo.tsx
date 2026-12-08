// import { cn } from "@/lib/utils";
// import Image from "next/image";
// import Link from "next/link";

// export const Logo = ({ width = "w-[100px]" }) => {
//   return (
//     <Link href="/" className="inline-block">
//       <Image
//         src="/ls.svg"
//         alt="logo"
//         width={100}
//         height={40}
//         className={cn("h-auto", width)}
//       />
//     </Link>
//   );
// };

// export const Logowhite = ({ width = "w-[70px]" }) => {
//   return (
//     <Link href="/" className="inline-block">
//       <img src="/logowhite.png" alt="logo" className={cn("h-auto", width)} />
//     </Link>
//   );
// };

import Image from "next/image";
import { Quicksand } from "next/font/google";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

const font = Quicksand({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

interface Props {
  styles?: string;
}

export const Logo = ({ styles }: Props) => {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-x-1 p-[1px] rounded-lg", styles)}
    >
      <Image src="/lo.svg" height="32" width="32" alt="Logo" />
      <p className={cn("font-bold text-2xl text-black", font.className)}>
        {SITE_NAME}
      </p>
    </Link>
  );
};
export const LogoWhite = ({ styles }: Props) => {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-x-1 p-[1px] rounded-lg", styles)}
    >
      <Image src="/logo-white.svg" height="32" width="32" alt="Logo" />
      <p className={cn("font-bold text-2xl text-white", font.className)}>
        {SITE_NAME}
      </p>
    </Link>
  );
};
