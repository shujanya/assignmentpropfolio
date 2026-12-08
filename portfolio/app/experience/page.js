import PageHeader from "@/components/PageHeader";
import { experience } from "@/lib/data";
export const metadata = { title: "Experience" };
export default function Experience() {
  return (
    <>
      <PageHeader title="Experience" intro="Internships, leadership and activities." />
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.title}>
            <h3>{e.title} <span className="muted">· {e.org}</span></h3>
            <p className="muted">{e.period}</p>
            <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </>
  );
}
