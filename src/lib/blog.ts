
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'

const BLOG_DIRECTORY = path.join(process.cwd(), 'src/content/blog')

export interface BlogArticle {
  slug: string
  title: string
  description: string
  category: string
  cover: string
  draft: boolean
  publishedAt: string
  content: string
  keywords: string[]
  readingMinutes: number
}

export type BlogArticlePreview = Omit<BlogArticle, 'content'>


const WORDS_PER_MINUTE = 200

function calculateReadingTime(content: string): number {
  const text = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_~`[\]()]/g, ' ')

  const words = text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}


async function readArticle(fileName: string): Promise<BlogArticle> {

  const slug = fileName.replace(/\.mdx$/, '')
  const filePath = path.join(BLOG_DIRECTORY, fileName)
  const source = await readFile(filePath, 'utf8')
  
  const { data, content } = matter(source)
  
  if (
    typeof data.title !== 'string' ||
    typeof data.description !== 'string' ||
    typeof data.category !== 'string' ||
    typeof data.cover !== 'string' ||
    typeof data.draft !== 'boolean' ||
    typeof data.publishedAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.publishedAt) ||
    (data.keywords !== undefined && !Array.isArray(data.keywords))
  ) {
    throw new Error(`Metadatos inválidos en el artículo: ${slug}`)
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    category: data.category,
    cover: data.cover,
    draft: data.draft,
    content,
    publishedAt: data.publishedAt,
    readingMinutes: calculateReadingTime(content),
    keywords: Array.isArray(data.keywords) ? data.keywords : []
  }
}

export async function getArticles(): Promise<BlogArticlePreview[]> {
  const files = await readdir(BLOG_DIRECTORY)

  const articles = await Promise.all(
    files
      .filter(file => file.endsWith('.mdx'))
      .map(file => readArticle(file))
  )

  return articles
    .filter(article => !article.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(({ ...article }) => article)
}

export async function getArticleBySlug(slug: string): Promise<BlogArticle | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return null
  }

  try {
    const article = await readArticle(`${slug}.mdx`)

    return article.draft ? null : article
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return null
    }

    throw error
  }
}
