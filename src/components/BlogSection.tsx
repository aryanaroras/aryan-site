import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { blogPosts } from "@/lib/data";

export default function BlogSection() {
  return (
    <section id="insights" className="px-6 py-24 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Transmission log"
          title="Insights & write-ups."
          description="Technical notes from the field — security audits, autonomous systems, and the engineering behind them."
        />

        {/* A table of contents rather than cards; there are no article pages yet. */}
        <ul className="border-b border-line">
          {blogPosts.map((post) => (
            <li key={post.title} className="border-t border-line">
              <Reveal as="article" className="grid gap-3 py-9 md:grid-cols-[12rem_1fr] md:gap-10">
                <p className="label flex gap-4 md:flex-col md:gap-2 md:pt-2">
                  <span className="!text-ink">{post.tag}</span>
                  <span>{post.readTime}</span>
                </p>
                <div className="max-w-2xl">
                  <h3 className="mb-3 text-2xl leading-tight sm:text-3xl">{post.title}</h3>
                  <p className="text-sm leading-relaxed text-slate">{post.excerpt}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
