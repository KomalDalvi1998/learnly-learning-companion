import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ageBands, bandForMonths } from "@/lib/learnly/ages";
import { useDemo } from "@/lib/learnly/store";
export function AgeExplorer() {
  const { child, childAge, exploreAgeBand, setExploreAgeBand } = useDemo();
  const index = ageBands.findIndex((b) => b.id === exploreAgeBand);
  const actual = bandForMonths(childAge);
  return (
    <section className="age-explorer" aria-label="Explore learning ages">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 mb-3">
        <div className="min-w-0">
          <h3>Explore by age</h3>
          <p className="small mt-1">
            {child.name} · {child.age} actual age
            {childAge < 12 ? " · Learning begins at 1 year" : ""}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setExploreAgeBand(actual.id)}>
          <RotateCcw size={14} /> Child’s age
        </Button>
      </div>
      <div className="flex items-center gap-1 min-w-0">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous age band"
          disabled={index === 0}
          onClick={() => setExploreAgeBand((ageBands[Math.max(0, index - 1)] ?? ageBands[0]).id)}
        >
          <ChevronLeft />
        </Button>
        <div className="age-options" role="group" aria-label="Age bands">
          {ageBands.map((b) => (
            <Button
              key={b.id}
              variant={b.id === exploreAgeBand ? "secondary" : "ghost"}
              size="sm"
              aria-pressed={b.id === exploreAgeBand}
              onClick={() => setExploreAgeBand(b.id)}
            >
              {b.label}
            </Button>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next age band"
          disabled={index === ageBands.length - 1}
          onClick={() =>
            setExploreAgeBand(
              (ageBands[Math.min(ageBands.length - 1, index + 1)] ?? ageBands[0]).id,
            )
          }
        >
          <ChevronRight />
        </Button>
      </div>
      {(actual.id !== exploreAgeBand || childAge < 12) && (
        <p className="age-preview-note">
          Previewing {ageBands[index]?.label}. {child.name}’s profile and learning records are
          unchanged. Materials are not assigned automatically.
        </p>
      )}
    </section>
  );
}
