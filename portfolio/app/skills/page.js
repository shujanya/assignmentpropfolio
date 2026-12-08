import PageHeader from "@/components/PageHeader";
import { skills } from "@/lib/data";
export const metadata = { title: "Skills" };
export default function Skills() {
  return (
    <>
      <PageHeader title="Skills" intro="Technologies and tools I work with." />
      <div className="grid">
        {Object.entries(skills).map(([group, items]) => (
          <section className="card" key={group}>
            <h3>{group}</h3>
            <ul className="tags">{items.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
