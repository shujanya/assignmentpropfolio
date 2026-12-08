import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects } from "@/lib/data";
export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="muted">{profile.role}</p>
        <h1>Hi, I&apos;m {profile.name}. {profile.tagline}</h1>
        <div className="row">
          <Button href="/projects">View projects</Button>
          <Button href="/contact" variant="ghost">Get in touch</Button>
        </div>
        <dl className="stats">
          {profile.stats.map(([n, l]) => (<div key={l}><dt>{n}</dt><dd>{l}</dd></div>))}
        </dl>
      </section>
      <section>
        <h2>Featured projects</h2>
        <div className="grid">{projects.slice(0, 3).map((p) => <ProjectCard key={p.title} {...p} />)}</div>
      </section>
    </>
  );
}
