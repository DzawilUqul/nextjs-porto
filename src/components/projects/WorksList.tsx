import type { Project } from "@/types";
import WorkRow from "./WorkRow";

/** The plain list. Also what visitors see before the filters load. */
export default function WorksList({ projects }: { projects: Project[] }) {
  return (
    <ul>
      {projects.map((p) => (
        <li key={p.slug}>
          <WorkRow project={p} />
        </li>
      ))}
    </ul>
  );
}
