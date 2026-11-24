import { stats } from "@/data/content";

export default function Stats() {
  return (
    <div className="stats">
      <div className="wrap gutter">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <div className="num">{stat.num}</div>
            <div className="label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
