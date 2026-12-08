import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/data";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" intro="Open to internships and hackathon teams. Send me a message." />
      <div className="two-col">
        <ContactForm />
        <div className="prose">
          <h2>Elsewhere</h2>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
          <p><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
      </div>
    </>
  );
}
