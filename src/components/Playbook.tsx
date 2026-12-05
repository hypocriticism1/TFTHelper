import type { Comp } from "../data/types.ts";
import { playbookFor } from "../search/playbook.ts";

/** Simulator playbook for a measured deck. Other decks render nothing. */
export function Playbook({ comp, note }: { comp: Comp; note?: string }) {
  const sections = playbookFor(comp);
  if (!sections) return null;
  return (
    <div className="playbook" data-playbook={comp.id}>
      <h4>시뮬레이터 공략</h4>
      {note ? <p className="muted">{note}</p> : null}
      {sections.map((section) => (
        <section key={section.heading}>
          <h5>{section.heading}</h5>
          {section.paragraphs.map((text, index) => (
            <p key={`${section.heading}-${index}`}>{text}</p>
          ))}
        </section>
      ))}
    </div>
  );
}
