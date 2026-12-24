import { Breadcrumbs } from "./breadcrumbs";
import { Container } from "./ui";

export function LegalPage({ title, path, updated, sections }: { title: string; path: string; updated: string; sections: [heading: string, body: React.ReactNode][] }) {
  return (
    <Container className="pb-20 pt-6">
      <Breadcrumbs items={[{ name: title, path }]} />
      <div className="mt-9 max-w-[46rem] sm:mt-12">
        <h1 className="font-display text-[2.1rem] font-medium leading-[1.14] tracking-[-0.018em] sm:text-[2.75rem]">{title}</h1>
        <p className="mt-3 text-muted">Last updated {updated}</p>
        {sections.map(([h, b]) => (
          <section key={h} className="mt-9"><h2 className="font-display text-xl font-semibold">{h}</h2><div className="mt-2 space-y-3 leading-relaxed text-muted">{b}</div></section>
        ))}
      </div>
    </Container>
  );
}
