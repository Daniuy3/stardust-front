
import type { ComponentPropsWithoutRef } from 'react'
import { CodeBlock } from './CodeBlog'
import { BlogFigure } from './BlogFigure'

export const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      {...props}
      className="mt-14 mb-5 text-3xl font-bold tracking-tight md:text-4xl"
    />
  ),

  h3: (props: ComponentPropsWithoutRef<'h3'>) => (
    <h3
      {...props}
      className="mt-10 mb-4 text-2xl font-semibold"
    />
  ),

  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p
      {...props}
      className="mb-6 text-lg leading-8 text-[#30384A]"
    />
  ),

  a: (props: ComponentPropsWithoutRef<'a'>) => (
    <a
      {...props}
      className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-500"
    />
  ),

  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      {...props}
      className="my-6 list-disc space-y-3 pl-6 text-lg leading-8"
    />
  ),

  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      {...props}
      className="my-6 list-decimal space-y-3 pl-6 text-lg leading-8"
    />
  ),

  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      {...props}
      className="my-10 border-l-4 border-blue-600 bg-[#DEEAFB]/50 px-6 py-5 italic [&>p]:mb-0"
    />
  ),

  pre: (props: ComponentPropsWithoutRef<'pre'>) => (
    <CodeBlock {...props} />
    ),

  code: (props: ComponentPropsWithoutRef<'code'>) => (
    <code
      {...props}
      className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-sm text-blue-900"
    />
  ),

  BlogFigure
}
