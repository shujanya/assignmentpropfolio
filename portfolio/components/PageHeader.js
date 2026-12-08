export default function PageHeader({ title, intro }) {
  return (<header className="page-header"><h1>{title}</h1>{intro && <p>{intro}</p>}</header>);
}
