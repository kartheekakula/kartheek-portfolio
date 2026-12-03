import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/data/content";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

const caseStudyProjects = content.projects.filter(
  (project) => !project.comingSoon && Boolean(project.caseStudy)
);

export function generateStaticParams() {
  return caseStudyProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudyProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = caseStudyProjects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = caseStudyProjects[currentIndex];
  const caseStudy = project.caseStudy!;
  const nextProject =
    caseStudyProjects[(currentIndex + 1) % caseStudyProjects.length];

  return (
    <div className="min-h-[100dvh] w-full bg-[#EFEBE3] text-[#0A0A0A] flex flex-col justify-between">
      <article className="w-full max-w-4xl mx-auto px-6 pt-28 sm:pt-32 pb-20 sm:px-12 md:px-16 flex flex-col gap-12 sm:gap-14">
        {/* Back Link */}
        <nav aria-label="Breadcrumb">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-sans text-[12px] uppercase tracking-[0.14em] text-[#6B665C] hover:text-[#0A0A0A] transition-colors font-semibold"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Projects</span>
          </Link>
        </nav>

        {/* Header: Eyebrow + Case Study Title (Neue Montreal / font-hero-sans) + Lead Summary */}
        <header className="flex flex-col gap-5">
          <div className="flex items-center gap-3 font-sans font-medium text-[11px] leading-[1.5] tracking-[0.22em] uppercase text-[#6B665C]">
            <span className="tabular-nums">{project.numeral}</span>
            <span aria-hidden="true" className="h-3 w-px bg-[#0A0A0A]/20" />
            <span>{project.category}</span>
          </div>

          <h1 className="font-hero-sans text-4xl sm:text-6xl md:text-[64px] font-extrabold text-[#0A0A0A] tracking-[-0.03em] leading-[0.98]">
            {project.title}
          </h1>

          <p className="font-sans text-lg sm:text-xl text-[#2C2C28] font-medium leading-[1.6] max-w-2xl">
            {caseStudy.summary}
          </p>
        </header>

        {/* Metadata Strip: Role, Year, Status */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[#0A0A0A]/25 py-5 gap-6 sm:gap-0 sm:divide-x sm:divide-[#0A0A0A]/20 font-sans">
          <div className="flex flex-col gap-1 sm:pr-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B665C]">
              Role
            </span>
            <span className="text-sm text-[#0A0A0A] font-semibold">
              {caseStudy.role}
            </span>
          </div>

          <div className="flex flex-col gap-1 sm:px-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B665C]">
              Year
            </span>
            <span className="text-sm text-[#0A0A0A] font-semibold tabular-nums">
              {caseStudy.year}
            </span>
          </div>

          <div className="flex flex-col gap-1 sm:pl-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B665C]">
              Status
            </span>
            <span className="text-sm text-[#B83B00] font-semibold">
              {caseStudy.status}
            </span>
          </div>
        </div>

        {/* Project Overview Panel (dark surface matching Projects section tokens) */}
        <section
          aria-label="Project overview"
          className="relative w-full rounded-[10px] overflow-hidden bg-[#000000] text-[#F9F9F9] p-6 sm:p-10 shadow-[0_22px_50px_rgba(10,10,10,0.14)]"
        >
          <div
            aria-hidden="true"
            className="aurora-flow pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
                Case Study Brief
              </span>
              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/[0.08] text-[#E0E0E0] border border-white/[0.15] rounded-[3px] px-2 py-[3px] font-hero-sans font-medium text-[10px] tracking-[0.12em] uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <p className="font-hero-sans text-xl sm:text-2xl font-medium leading-[1.4] text-[#F9F9F9] max-w-2xl">
              {project.description}
            </p>
          </div>
        </section>

        {/* What & How Breakdown */}
        <div className="flex flex-col gap-10 font-sans">
          <section className="flex flex-col gap-3">
            <h2 className="font-hero-sans text-2xl sm:text-3xl text-[#0A0A0A] font-bold tracking-[-0.02em]">
              What it is
            </h2>
            <p className="text-base sm:text-lg text-[#2C2C28] leading-[1.7] font-normal">
              {caseStudy.what}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-hero-sans text-2xl sm:text-3xl text-[#0A0A0A] font-bold tracking-[-0.02em]">
              How it works
            </h2>
            <p className="text-base sm:text-lg text-[#2C2C28] leading-[1.7] font-normal">
              {caseStudy.how}
            </p>
          </section>
        </div>

        {/* Next Project CTA */}
        <div className="border-t border-[#0A0A0A]/20 pt-10 flex items-center justify-between font-sans">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group relative inline-flex items-center gap-2 pb-1.5 text-base font-bold text-[#0A0A0A]"
          >
            <span>Next project: {nextProject.title}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
            >
              ↗
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#0A0A0A]/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#0A0A0A] origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100"
            />
          </Link>
        </div>
      </article>

      {/* Consistent Page Footer Colophon + "+++" */}
      <footer className="w-full px-5 min-[769px]:px-[3vw] pb-8 pt-6 flex flex-col gap-5">
        <p className="font-sans font-medium text-[12px] leading-[1.5] tracking-[0.04em] text-[#6B6B63] text-center">
          Written, directed and built by Kartheek · 2026
        </p>
        <div
          aria-hidden="true"
          className="w-full flex items-center justify-between text-[#0A0A0A]/35 select-none leading-none font-sans"
        >
          <span className="text-[20px]">+</span>
          <span className="text-[13px]">+</span>
          <span className="text-[20px]">+</span>
        </div>
      </footer>
    </div>
  );
}
