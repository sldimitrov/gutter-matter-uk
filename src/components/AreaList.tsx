import { MapPin } from "lucide-react";
import { areas } from "@/content";
import { cn } from "@/lib/utils";

/** The service areas from content/areas.json as a row of chips, in the order the client set. */
const AreaList = ({ className }: { className?: string }) => (
  <ul className={cn("flex flex-wrap justify-center gap-3", className)} aria-label="Areas we cover">
    {areas.map((area) => (
      <li
        key={area.name}
        className="inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-sm font-medium shadow-sm"
      >
        <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
        {area.name}
      </li>
    ))}
  </ul>
);

export default AreaList;
