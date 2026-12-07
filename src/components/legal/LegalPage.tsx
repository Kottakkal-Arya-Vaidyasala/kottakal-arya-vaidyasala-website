import PageHeader from "@/components/common/PageHeader";
import Container from "@/components/common/Container";
import BlogBlocks from "@/components/blog/BlogBlocks";
import JsonLd from "@/components/common/JsonLd";
import { breadcrumbSchema } from "@/app/schema";
import type { BlogBlock } from "@/data/blog";

/** Shared layout for the Privacy Policy and Terms pages. */
export default function LegalPage({
  title,
  path,
  lastUpdated,
  blocks,
}: {
  title: string;
  path: string;
  lastUpdated: string;
  blocks: BlogBlock[];
}) {
  return (
    <main className="bg-brand-cream flex min-h-screen flex-col overflow-hidden">
      <JsonLd data={breadcrumbSchema([{ name: title, path }])} />
      <PageHeader
        title={title}
        subtitle={`Last updated: ${lastUpdated}`}
        breadcrumbs={[{ label: title }]}
        bgImage="/images/hero/home-carousel2.webp"
      />
      <section className="py-12 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-base leading-relaxed text-gray-700 md:text-lg">
            <BlogBlocks blocks={blocks} />
          </div>
        </Container>
      </section>
    </main>
  );
}
