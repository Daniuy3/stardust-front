
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getArticleBySlug, getArticles } from '@/lib/blog'
import { Metadata } from 'next'
import { mdxComponents } from '@/components/blog/mdx-components'
import rehypePrettyCode, { type Options } from 'rehype-pretty-code'


export async function generateMetadata({
  params
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    return {
      title: 'Artículo no encontrado',
      robots: {
        index: false,
        follow: false
      }
    }
  }

  return {
    title: article.title,
    description: article.description,

    alternates: {
      canonical: `/blog/${article.slug}`
    },

    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      url: `/blog/${article.slug}`,
      images: [
        {
          url: article.cover,
          alt: article.title
        }
      ]
    },

    keywords: article.keywords,

    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [article.cover]
    }
  }
}


export const dynamicParams = false

export async function generateStaticParams() {
  const articles = await getArticles()

  return articles.map(article => ({
    slug: article.slug
  }))
}


interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

const prettyCodeOptions: Options = {
  theme: 'github-dark',
  keepBackground: false,
  defaultLang: 'plaintext'
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  
    return (
    <main className="bg-[#F7EFEB] text-[#0A1225]">
        
        <div className=" px-5 pt-10 md:px-10 bg-[#DEEAFB]">
            <div className=" flex items-center justify-between border-b border-[#0A1225]/30 pb-5">
                    <Link
                        href="/blog"
                        className="text-sm font-semibold hover:text-blue-700"
                    >
                        ← Volver a artículos
                    </Link>

                    <span className="text-sm font-semibold uppercase tracking-widest">
                        Stardust / Journal
                    </span>
            </div>
        </div>

        <section
            className='flex flex-col gap-10 bg-[#DEEAFB] px-5 pt-24 pb-28 md:px-10 lg:flex-row lg:items-center'
        >
            <div className="min-w-0 flex-1">
                <div className="mx-auto max-w-7xl">
                    

                    <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                    {article.category}
                    </p>

                    <h1 className="max-w-5xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
                    {article.title}
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-700 md:text-xl">
                    {article.description}
                    </p>

                    <time dateTime={article.publishedAt}>
                      {new Intl.DateTimeFormat('es-MX', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        timeZone: 'UTC'
                      }).format(new Date(`${article.publishedAt}T00:00:00Z`))}
                    </time>

                    <p className="mt-2 text-sm text-slate-500">
                      {article.readingMinutes} min de lectura
                    </p>
                </div>
            </div>

            <div className="w-full min-w-0 lg:flex-1">
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                    <Image
                        src={article.cover}
                        alt={article.title}
                        fill
                        priority
                        sizes="(min-width: 1280px) 1280px, 100vw"
                        className="object-cover"
                    />
                </div>
            </div>
        </section>

        {/* Contenido MDX */}
        <article className="mx-auto max-w-3xl px-5 py-20 md:py-28">
          <div className="border-t border-[#0A1225]/20 pt-10">
              <MDXRemote
                source={article.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    rehypePlugins: [
                      [rehypePrettyCode, prettyCodeOptions]
                    ]
                  }
                }}
              />
          </div>
        </article>
    </main>
    )

}
