import Link from "next/link";
export default function Button({ href, children, variant = "primary", external, ...rest }) {
  const cls = `btn btn-${variant}`;
  if (!href) return <button className={cls} {...rest}>{children}</button>;
  if (external) return <a className={cls} href={href} target="_blank" rel="noreferrer">{children}</a>;
  return <Link className={cls} href={href}>{children}</Link>;
}
