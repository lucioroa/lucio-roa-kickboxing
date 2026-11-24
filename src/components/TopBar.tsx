import { topbar } from "@/data/content";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap gutter">
        <span className="name">{topbar.name}</span>
        <a className="cta" href={topbar.cta.href}>
          {topbar.cta.label}
        </a>
      </div>
    </div>
  );
}
