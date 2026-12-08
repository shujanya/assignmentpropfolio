import PageHeader from "@/components/PageHeader";
import { achievements } from "@/lib/data";
export const metadata = { title: "Achievements" };
export default function Achievements() {
  return (
    <>
      <PageHeader title="Achievements" intro="Certifications, awards and hackathons." />
      <div className="grid">
        {achievements.map((a) => (
          <article className="card" key={a.title}>
            <p className="muted">{a.type} · {a.year}</p>
            <h3>{a.title}</h3>
            <p>{a.detail}</p>
          </article>
        ))}
      </div>
    </>
  );
}
