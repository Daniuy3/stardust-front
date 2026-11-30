
import { getArticles } from "@/lib/blog";
import { Button } from "@heroui/react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Artículos y experimentos",
  description:
    "Explora artículos sobre Linux, desarrollo de software, servidores e infraestructura desde la práctica.",
  alternates: {
    canonical: "/blog",
  },
};



interface Svgprops {
  fill?: string
}

const SvgBackground = (
    { fill= "#93B8E7" } : Svgprops
) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient
            id="blog-wave-gradient"
            x1="0"
            y1="1"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#B4D0F2" />
            <stop offset="100%" stopColor="#A7C7EC" />
          </linearGradient>
        </defs>

        {/* Curva principal */}
        <path
          d="
            M 960 420
            C 1080 365, 1090 280, 1210 190
            C 1290 130, 1370 65, 1440 0
            L 1440 420
            Z
          "
          fill={fill}
          opacity="0.2"
        />

        {/* Segunda curva para profundidad */}
        <path
          d="
            M 1160 420
            C 1280 385, 1380 295, 1440 205
            L 1440 420
            Z
          "
          fill={fill}
          opacity="0.2"
        />
      </svg>
    </div>
  )
}

export default async function BlogPage() {
  const articles = await getArticles();
  const [featured, ...others] = articles;

  const categories = [
    "TODOS",
    "LINUX",
    "DESARROLLO",
    "SERVIDORES",
    "INFRAESTRUCTURA",
    "EXPERIMENTOS"
  ]

  return (
    <main
      className="pt-20"
    >
      <section
        className="relative  isolate overflow-hidden pb-3"
      >

        <SvgBackground />

        <header>
          <div
            className="grid gap-6 px-5 pb-8 sm:px-10 lg:px-20 xl:grid-cols-[minmax(0,1.25fr)_auto_minmax(0,1fr)] xl:items-center xl:gap-8"
          >
            <div className="min-w-0">
              <p
                className="text-sm sm:text-base lg:text-xl"
              >
                STARDUST / JOURNAL
              </p>
              <h1
                className="text-4xl leading-tight font-black tracking-tight sm:text-6xl lg:text-7xl 2xl:text-8xl"
              >
                Artículos y
                <span
                  className="block"
                >
                  experimentos
                </span>
              </h1>
            </div>

            <div 
              aria-hidden="true"
              className="hidden h-20 w-px rounded-full bg-gray-300 xl:block"
            />

            <div
              className="min-w-0 max-w-xl space-y-2 text-base sm:text-lg 2xl:text-xl"
            >
              <p>
                Ideas, pruebas y aprendizajes sobre tecnología.
              </p>
              <p>
                Documentamos lo que construimos, investigamos y descubrimos el camino.
              </p>
            </div>
          </div>
        </header>

        <div
          className="hidden md:flex flex-col gap-3 border-y border-gray-500 px-5 py-3 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-20"
        >
          <div
            className="flex min-w-0 flex-wrap gap-x-3 gap-y-2"
          >
            {
              categories.map(categorie => (
                <span
                  key={categorie + "blog-categorie"}
                >
                  {categorie}
                </span>
              ))
            }
          </div>

          <p
            className="shrink-0 font-semibold lg:ml-auto"
          >
            {
              `${articles.length} ARTÍCULOS`
            }
          </p>
        </div>
      </section>
      
      {featured ? (
          <section
            className="isolate relative bg-[#F7EFEB]"
          >
            <SvgBackground fill="#B8B2D6"/>

            <div
              className="flex flex-col gap-6 px-5 py-8 sm:px-10 lg:flex-row lg:items-center lg:gap-8 lg:px-20 lg:py-10"
            >
              <div
                className="relative aspect-video w-full overflow-hidden lg:w-1/2 lg:shrink-0"
              >
                <Image 
                  alt="featured"
                  src={featured.cover}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 lg:flex-1">
                <p className="uppercase">
                  01 / {featured.category}
                </p>
                <h3
                  className="mt-2 text-3xl leading-tight font-bold tracking-tight sm:text-4xl xl:text-5xl"
                >
                  {
                    featured.title
                  }
                </h3>
                <p
                  className="mt-3 text-base sm:text-lg"
                >
                  { featured.description }
                </p>
                <Link
                  href={`/blog/${featured.slug}`}
                  
                >
                    <Button
                      className="mt-3 gap-4 rounded-sm hover:bg-transparent hover:text-blue-700"
                      variant="ghost"
                    >
                      VER ARTÍCULO
                      <FaArrowRightLong aria-hidden="true" className="size-4" />
                    </Button>
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <p className="py-20 text-center text-lg">
            Todavía no hay artículos publicados.
          </p>
        )}
      

      <section
        aria-label="Más artículos"
        className="relative isolate overflow-hidden px-5 py-6 sm:px-10 lg:px-20"
      >

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {others.map((article, index) => (
            <article
              key={article.slug}
              className="grid min-w-0 gap-5 border-gray-500/60 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-6 lg:gap-8 not-first:border-t not-first:pt-6 lg:not-first:border-t-0 lg:not-first:border-l lg:not-first:pt-0 lg:not-first:pl-8"
            >
              <div className="relative aspect-8/5 self-start overflow-hidden">
                <Image
                  src={article.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-col items-start">
                <p className="mb-2 text-xs font-bold tracking-[0.2em] uppercase">
                  {String(index + 2).padStart(2, "0")} / {article.category}
                </p>
                <h2 className="text-2xl leading-tight font-bold tracking-tight">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-snug">
                  {article.description}
                </p>
                <Link
                  href={`/blog/${article.slug}`}
                >
                  <Button
                    variant="ghost"
                    className="hover:text-blue-700 hover:bg-transparent mt-3 h-auto justify-start gap-4 rounded-sm p-0 text-xs font-bold tracking-[0.25em]"
                  >
                    VER ARTÍCULO
                    <FaArrowRightLong aria-hidden="true" className="size-4 shrink-0" />
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="archivo"
        aria-labelledby="blog-archive-title"
        className="relative isolate overflow-hidden border-t border-white/60 bg-[#EDEBF6] px-5 py-6 sm:px-10 lg:px-20"
      >
        <SvgBackground fill="#B8B2D6" />

        <header className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 id="blog-archive-title" className="text-3xl font-black tracking-tight sm:text-4xl">
            Explorar el archivo.
          </h2>
          <a
            href="#archivo"
            className="inline-flex items-center gap-3 text-xs font-bold tracking-widest uppercase transition-colors hover:text-blue-700"
          >
            Todos los artículos
            <FaArrowRightLong aria-hidden="true" className="size-4" />
          </a>
        </header>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {articles.map((article, index) => (
            <Link
              href={`/blog/${article.slug}`}
              key={article.slug}
              className="min-w-0 border-gray-500/60 not-first:border-t not-first:pt-5 md:not-first:border-t-0 md:not-first:border-l md:not-first:pt-0 md:not-first:pl-8"
            >
              <p className="mb-2 text-xs font-bold tracking-[0.2em] uppercase">
                {String(index + 1).padStart(2, "0")} / {article.category}
              </p>
              <h3 className="max-w-xs text-xl leading-tight font-bold tracking-tight">
                {article.title}
              </h3>
              <span aria-hidden="true" className="mt-3 block h-0.5 w-5 bg-current" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
