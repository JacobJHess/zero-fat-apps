import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Button from '@/app/components/Button';
import { getPostBySlug } from '@/lib/mdx';
import * as MDXComponents from '@/app/components/MDXComponents';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    return {
      title: 'Post Not Found | Zero Fat Apps Blog',
      description: 'The requested post could not be found.',
      alternates: { canonical: `/blog/${params.slug}` },
    };
  }

  return {
    title: `${post.metadata.title} | Zero Fat Apps Blog`,
    description: post.metadata.description,
    alternates: {
      canonical: `/blog/${post.metadata.slug}`,
    },
    openGraph: {
      title: `${post.metadata.title} | Zero Fat Apps Blog`,
      description: post.metadata.description,
      url: `/blog/${post.metadata.slug}`,
      type: 'article',
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="w-full">
      <section className="w-full py-20">
        <article className="prose prose-zinc max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#6B6B6B]">
            {post.metadata.title}
          </h1>
          
          <div className="text-sm mb-8 text-[#6B6B6B]">
            Published on {post.metadata.date}
          </div>

          <div className="border-t border-zinc-300 pt-8">
            <MDXRemote
              source={post.content}
              components={{
                h1: (props) => <MDXComponents.MDXHeading level={1} {...props} />,
                h2: (props) => <MDXComponents.MDXHeading level={2} {...props} />,
                h3: (props) => <MDXComponents.MDXHeading level={3} {...props} />,
                h4: (props) => <MDXComponents.MDXHeading level={4} {...props} />,
                h5: (props) => <MDXComponents.MDXHeading level={5} {...props} />,
                h6: (props) => <MDXComponents.MDXHeading level={6} {...props} />,
                p: (props) => <MDXComponents.MDXParagraph {...props} />,
                code: (props) => <MDXComponents.MDXCode {...props} />,
                ul: (props) => <MDXComponents.MDXList {...props} />,
                ol: (props) => <MDXComponents.MDXList ordered {...props} />,
                li: (props) => <MDXComponents.MDXListItem {...props} />,
              }}
            />
          </div>
        </article>
      </section>

      <section className="w-full py-12 text-center pb-20">
        <Button variant="secondary" href="/blog">
          ← Back to Blog
        </Button>
      </section>
    </div>
  );
}
