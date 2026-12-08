import PageHeader from "@/components/PageHeader";
import { profile } from "@/lib/data";
export const metadata = { title: "About" };
export default function About() {
  return (
    <>
      <PageHeader title="About me" intro={`Based in ${profile.location}`} />
      <div className="prose">
        {profile.about.map((p) => <p key={p}>{p}</p>)}
        <h2>Interests</h2>
        <ul className="tags">{profile.interests.map((i) => <li key={i}>{i}</li>)}</ul>
        <h2>Career goal</h2>
        <p>{profile.goals}</p>
      </div>
    </>
  );
}
