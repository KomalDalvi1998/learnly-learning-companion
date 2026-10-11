import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useDemo } from "@/lib/learnly/store";
import { pageSvg, svgData } from "@/lib/learnly/resources/templates";
export function ResourceShelf({ subject }: { subject?: string | undefined }) {
  const { printables, exploreAgeBand } = useDemo();
  const materials = printables
    .filter((r) => r.ageBandId === exploreAgeBand && (!subject || r.subject === subject))
    .slice(0, 3);
  return (
    <section className="wide-section">
      <h2>Practice & printable materials · {exploreAgeBand} years</h2>
      <div className="item-grid mt-5">
        {materials.map((r) => (
          <Link
            key={r.id}
            className="resource-card printable-card"
            to="/library/resource/$id"
            params={{ id: r.id }}
          >
            <div className="resource-thumbnail">
              <img
                src={svgData(pageSvg(r.activityPages[0], r))}
                alt={r.title}
                width={1000}
                height={1414}
              />
            </div>
            <h3>{r.title}</h3>
            <p className="small mt-2">
              {r.type} · {r.language}
            </p>
            <span className="text-link mt-3">
              Preview material <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
      <Link className="text-link mt-4" to="/library">
        View this age collection <ArrowRight size={14} />
      </Link>
    </section>
  );
}
