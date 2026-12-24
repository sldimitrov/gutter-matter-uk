import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { areaHref, areas } from "@/content";
import { cn } from "@/lib/utils";

const chipClass = "inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-sm font-medium shadow-sm";

/**
 * The areas from content/areas as a row of chips, in the order the client set.
 * An area with its own published page links to it.
 */
const AreaList = ({ className }: { className?: string }) => (
  <ul className={cn("flex flex-wrap justify-center gap-3", className)} aria-label="Areas we cover">
    {areas.map((area) => {
      const href = areaHref(area);
      const label = (
        <>
          <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
          {area.name}
        </>
      );
      return (
        <li key={area.name}>
          {href ? (
            <Link to={href} className={cn(chipClass, "hover:bg-secondary")}>
              {label}
            </Link>
          ) : (
            <span className={chipClass}>{label}</span>
          )}
        </li>
      );
    })}
  </ul>
);

export default AreaList;
