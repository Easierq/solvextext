// "use client";

// import { useEffect, useState } from "react";
// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
// import { cn } from "@/lib/utils";
// import {
//   FacebookLogo,
//   InstagramLogo,
//   QuickAccessIcon,
//   TiktokLogo,
// } from "./icons";
// import { usePathname } from "next/navigation";
// import { Separator } from "../ui/separator";
// import Link from "next/link";
// import { Logo } from "./logo";

// const links = [
//   {
//     name: "Features",
//     href: "/features",
//   },
//   {
//     name: "Pricing",
//     href: "/pricing",
//   },
//   {
//     name: "FAQs",
//     href: "/faq",
//   },
//   {
//     name: "Contact",
//     href: "/contact",
//   },
// ];
// export const MobileToggle = ({ active }: { active: boolean }) => {
//   const pathname = usePathname();
//   const [isClient, setIsClient] = useState(false);

//   useEffect(() => setIsClient(true), []);
//   if (!isClient)
//     return (
//       <div className="bg-none p-0 flex md:hidden">
//         {/* <Menu className="h-9 w-9" /> */}
//         <QuickAccessIcon
//           className={cn(
//             "h-6 w-6 ml-[2px] mb-1 cursor-pointer text-brand",
//             active && "text-brand",
//             pathname !== "/" && "text-brand"
//           )}
//         />
//       </div>
//     );

//   return (
//     <Sheet>
//       <SheetTrigger asChild className="flex md:hidden">
//         <div className="bg-none p-0">
//           {/* <Menu className="h-9 w-9" /> */}
//           <QuickAccessIcon
//             className={cn(
//               "h-6 w-6 ml-[2px] mb-1 cursor-pointer text-brand",
//               active && "text-brand",
//               pathname !== "/" && "text-brand"
//             )}
//           />
//         </div>
//       </SheetTrigger>
//       <SheetContent className="pt-3 text-slate-800 px-0 bg-white border-none w-full backdrop-blur-sm bg-opacity-60">
//         <SheetHeader className="hidden">
//           <SheetTitle>Sidebar</SheetTitle>
//           <SheetDescription>Sidebar menu</SheetDescription>
//         </SheetHeader>
//         <div className="py-3 px-4">
//           <Logo />
//           <div className="flex flex-col mt-8 text-slate-700 text-lg w-[90%]">
//             <span>
//               Discover the most outstanding way of visitor management.
//             </span>

//             <div className="flex justify-between items-center mt-6">
//               <div className="flex items-center gap-5 text-brand-purple">
//                 <Link
//                   href="https://www.tiktok.com/@creativedreyy?_t=ZS-8xfjLFcuiST&_r=1"
//                   target="_blank"
//                 >
//                   <TiktokLogo className="h-5 w-5" />
//                 </Link>
//                 <Link
//                   href="https://www.facebook.com/share/18KXdfkRCw/"
//                   target="_blank"
//                 >
//                   <FacebookLogo className="h-5 w-5" />
//                 </Link>
//                 <Link
//                   href="https://www.instagram.com/creativedrey1?igsh=MWc0enBqMGQ1cWV5eg=="
//                   target="_blank"
//                 >
//                   <InstagramLogo className="h-5 w-5" />
//                 </Link>
//               </div>
//               <div></div>
//             </div>
//           </div>
//         </div>
//         {/* <Separator className="w-full" /> */}
//         <div className="flex flex-col py-6 gap-y-1 text-slate-900 m-4 rounded-xl">
//           {links.map((item) => (
//             <SheetClose
//               className="text-start flex w-full px-3 font-medium text-xl hover:bg-brand/10 rounded-lg py-2"
//               asChild
//             >
//               <Link key={item.name} href={item.href}>
//                 {item.name}
//               </Link>
//             </SheetClose>
//           ))}
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// };
