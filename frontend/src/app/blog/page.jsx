import Link from 'next/link';
import { BLOG_POSTS } from '@/data/portalData';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Student Guides & Blog',
  description: 'Helpful guides on Malaysia university tuition fees, EMGS student visa stages, MDAC, and Foundation-to-PhD admission pathways.',
  path: '/blog'
});

export default function BlogPage() {
  return (
    <div>
      <section className="bg-[#222E68] text-white py-12 border-b-4 border-b-[#CCA847]">
        <div className="dh-container">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Student Guides &amp; Blog</h1>
          <p className="text-[#E4E8F5] mt-2 max-w-2xl">Actionable articles written to help students compare Malaysian universities and prepare stronger applications.</p>
        </div>
      </section>
      <section className="dh-container py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="bg-white border border-[#DFE3EC] rounded-lg p-6 flex flex-col">
            <span className="inline-block self-start text-[11px] font-bold uppercase bg-[#E9ECF5] text-[#222E68] px-2 py-0.5 rounded">
              {post.category}
            </span>
            <h2 className="text-lg font-bold text-[#222E68] mt-3 leading-snug">
              <Link href={`/blog/${post.slug}`} className="hover:text-[#B08A35]">{post.title}</Link>
            </h2>
            <p className="text-xs text-[#5A6275] mt-1">{post.publishedAt}</p>
            <p className="text-sm text-[#22283A] mt-3 flex-1">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="btn-outline-navy mt-5 text-xs">Read Guide</Link>
          </article>
        ))}
      </section>
    </div>
  );
}
