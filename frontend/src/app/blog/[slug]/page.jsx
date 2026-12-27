import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return buildMetadata({ title: 'Article Not Found' });
  return buildMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="dh-container py-12 max-w-3xl">
      <Link href="/blog" className="text-xs font-bold text-[#B08A35] hover:underline">&larr; Back to All Guides</Link>
      <span className="block mt-4 text-xs font-bold uppercase text-[#222E68]">{post.category} &bull; {post.publishedAt}</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#222E68] mt-2 leading-tight">{post.title}</h1>
      <div className="bg-white border border-[#DFE3EC] rounded-lg p-6 sm:p-8 mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-[#22283A]">
        {post.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/fees" className="btn-primary">Compare University Fees</Link>
        <Link href="/apply-now" className="btn-gold">Free Counselling</Link>
      </div>
    </article>
  );
}
