import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { blogPosts } from "@/lib/data";

export default function BlogSection() {
  return (
    <section id="insights" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          file="insights.md"
          eyebrow="Transmission log"
          title="Insights & write-ups."
          description="Technical notes from the field — security audits, autonomous systems, and the engineering behind them."
        />

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {blogPosts.map((post, i) => (
            <Reveal
              as="article"
              key={post.title}
              delay={(i % 3) * 0.08}
              className={`frost lift mb-5 break-inside-avoid rounded-xl px-5 sm:px-6 ${
                post.size === "tall" ? "py-9" : "py-6"
              }`}
            >
              <div className="mb-4 flex items-center justify-between gap-3 font-mono text-[11px]">
                <span className="rounded-md border border-edge px-2.5 py-1 text-ice">{post.tag}</span>
                <span className="text-faint">{post.readTime}</span>
              </div>

              <h3 className="mb-3 font-mono text-base leading-snug font-bold text-ink">
                <span aria-hidden="true" className="mr-2 text-aurora">
                  ##
                </span>
                {post.title}
              </h3>
              <p className="text-sm leading-relaxed text-mute">{post.excerpt}</p>

              <p className="mt-5 font-mono text-[11px] text-faint">Read log →</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
