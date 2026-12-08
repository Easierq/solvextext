"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import clsx from "clsx";

interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string | StaticImageData;
  href: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "electrical-compliance-checklist",
    category: "Conformité",
    title: "Votre installation électrique est-elle aux normes ?",
    excerpt:
      "Une liste de contrôle simple pour repérer les signes d’une installation vétuste, et ce que comprend réellement une inspection de conformité.",
    date: "18 nov. 2026",
    readTime: "5 min de lecture",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739688/eportfolio/rmneivloq2mpdp2mpet2.jpg",
    href: "/blog/electrical-compliance-checklist",
  },
  {
    id: "led-lighting-savings",
    category: "Éclairage",
    title: "Comment l’éclairage LED peut réduire votre facture d’énergie",
    excerpt:
      "Pourquoi passer l’éclairage intérieur et extérieur au LED est rentable, et comment choisir les luminaires adaptés à chaque pièce.",
    date: "29 oct. 2026",
    readTime: "4 min de lecture",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739716/eportfolio/bwowyuxsqcwxmtrbj12o.jpg",
    href: "/blog/led-lighting-savings",
  },
  {
    id: "smart-home-starter-guide",
    category: "Maison connectée",
    title: "Guide du débutant pour la domotique",
    excerpt:
      "De l’éclairage intelligent aux volets et interphones connectés, voici par où commencer et ce qu’il faut prévoir avant de tirer les câbles.",
    date: "7 oct. 2026",
    readTime: "6 min de lecture",
    image:
      "https://res.cloudinary.com/isiaqofficial/image/upload/v1796739741/eportfolio/viqsdwfgvmmrr4ubb081.jpg",
    href: "/blog/smart-home-starter-guide",
  },
];

export default function Blogs() {
  return (
    <section className="bg-white py-10 md:py-16 px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="max-w-2xl text-balance text-start md:text-center text-4xl font-medium text-slate-900 mx-auto md:text-5xl">
          Notre blog
        </h2>
        <div className="mt-6 max-w-md text-balance text-start md:text-center md:mx-auto text-slate-600">
          Guides pratiques et conseils sur la sécurité, l’éclairage, la maison
          connectée et bien plus encore, directement de nos électriciens.
        </div>

        <div className="mt-16 grid gap-16">
          {blogPosts.map((post, index) => (
            <Link
              key={post.id}
              href={post.href}
              className="group relative grid gap-4 opacity-90 transition-opacity duration-300 hover:opacity-100 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
            >
              <div className="col-span-1 flex flex-col justify-center gap-4">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-blue-950">
                    {post.category}
                  </span>
                  <span>
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h3 className="text-3xl font-medium text-slate-900 lg:text-4xl">
                  {post.title}
                </h3>
                <div className="max-w-md text-slate-600 leading-relaxed">
                  {post.excerpt}
                </div>

                <span className="after:absolute after:inset-0 font-medium text-slate-900 group-hover:text-black group-hover:underline transition-colors">
                  Lire l’article &nbsp;›
                </span>
              </div>

              {/* <div
                className={clsx(
                  "relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-200 to-blue-100 border border-slate-200/80 shadow-sm lg:col-span-2",
                  index % 2 === 1 && "md:-order-1"
                )}
              > */}
              <div
                className={clsx(
                  "relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-200 to-blue-100 border border-slate-200/80 shadow-sm lg:col-span-2",
                  // image on top on small screens
                  "-order-1",
                  // from md up, even posts go back to text-left / image-right
                  index % 2 === 0 && "md:order-none"
                )}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  quality={100}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
