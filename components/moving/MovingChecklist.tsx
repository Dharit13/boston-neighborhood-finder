"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { movingPhases, movingTasks } from "@/lib/moving";
import s from "./Moving.module.css";

const storageKey = "greater-boston:moving:v1";
type Progress = Partial<Record<string, "done" | "skipped">>;

function readProgress(): Progress {
  const raw: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
  if (!raw || typeof raw !== "object") return {};
  const result: Progress = {};
  for (const task of movingTasks) {
    const status = (raw as Record<string, unknown>)[task.id];
    if (status === "done" || status === "skipped") result[task.id] = status;
  }
  return result;
}

const stages = movingPhases.map(phase => ({
  ...phase, tasks: movingTasks.filter(task => task.phase === phase.name),
}));

export default function MovingChecklist() {
  const [progress, setProgress] = useState<Progress>({});
  const [temporary, setTemporary] = useState(false);

  useEffect(() => {
    function restore(event?: StorageEvent) {
      if (event?.key && event.key !== storageKey) return;
      try {
        setProgress(readProgress());
        setTemporary(false);
      } catch {
        setTemporary(true);
      }
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);

  function update(id: string, state: Progress[string]) {
    const next = { ...progress, [id]: state };
    setProgress(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  const done = movingTasks.filter(task => progress[task.id] === "done").length;
  const skipped = movingTasks.filter(task => progress[task.id] === "skipped").length;
  const total = movingTasks.length - skipped;

  return (
    <div className={s.checklist} id="checklist">
      <aside className={s.summary} aria-labelledby="moving-progress">
        <h2 id="moving-progress">Your checklist</h2>
        <p role="status" className={s.count}>
          {!total ? "All tasks skipped" : done === total ? "All done!" : `${done} of ${total} done`}
          {skipped > 0 && total > 0 && <span>{skipped} skipped</span>}
        </p>
        <progress aria-label="Moving checklist" max={total || 1} value={done} />
        <p className={s.note}>{temporary ? "Progress lasts only until you leave this page." : "Progress saves in this browser."}</p>
        <nav aria-label="Moving timeline">
          {stages.map(({ name, id, tasks }, index) => (
            <a key={id} href={`#${id}`}>
              <span>0{index + 1}</span>{name}
              <Icon name={tasks.every(task => progress[task.id]) ? "right" : "south"} size={18} />
            </a>
          ))}
        </nav>
        <p className={s.local}>
          <strong>Outside Boston city limits?</strong>
          Check <a href="https://www.mass.gov/lists/massachusetts-city-and-town-websites" target="_blank" rel="noopener noreferrer">your city or town</a> for local rules. Skip the steps marked “City of Boston.”
        </p>
      </aside>
      <div>
        {stages.map(({ name, id, tasks }, index) => (
          <section className={s.stage} key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}><span aria-hidden="true">0{index + 1}</span>{name}</h2>
            <ul>
              {tasks.map(task => {
                const state = progress[task.id];
                const isSkipped = state === "skipped";
                const isDone = state === "done";
                return (
                  <li id={task.id} key={task.id} data-state={state}>
                    <div className={s.task}>
                      <h3>
                        <label>
                          <input type="checkbox" checked={isDone} disabled={isSkipped}
                            onChange={() => update(task.id, isDone ? undefined : "done")} />
                          <span>{task.title}</span>
                        </label>
                      </h3>
                      {!isDone && <button type="button" onClick={() => update(task.id, isSkipped ? undefined : "skipped")}
                        aria-label={`${isSkipped ? "Restore" : "Skip"} ${task.title}`}>{isSkipped ? "Restore" : "Skip"}</button>}
                    </div>
                    {!isSkipped && <div className={s.detail}>
                      <p>{task.detail}</p>
                      <div>
                        <a href={task.url} target="_blank" rel="noopener noreferrer">{task.source}<Icon name="arrow" size={16} /></a>
                        {task.cityOnly && <span>City of Boston</span>}
                      </div>
                    </div>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <a href="#checklist" className={s.back}>Back to checklist <Icon name="south" size={18} /></a>
      </div>
    </div>
  );
}
