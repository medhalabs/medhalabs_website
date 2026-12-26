import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MILESTONES } from "../content";

const YEARS = [...new Set(MILESTONES.map((m) => m.year))];

/** The studio's history, left to right. Swipe, drag, use the arrows or jump to a year. */
const Timeline = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  // The year button last pressed. It stays lit until the visitor scrolls by hand.
  const pickedRef = useRef<string | undefined>(undefined);
  const [year, setYear] = useState(YEARS[0]);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;

    const read = () => {
      const { scrollLeft, clientWidth, scrollWidth } = box;
      const room = scrollWidth - clientWidth;
      const at = room > 0 ? scrollLeft / room : 1;
      box.style.setProperty("--at", String((scrollLeft + clientWidth * (0.3 + 0.7 * at)) / scrollWidth));
      const items = [...box.querySelectorAll<HTMLElement>("[data-year]")];
      const near = scrollLeft + clientWidth * (0.25 + 0.7 * at);
      const current = items.filter((item) => item.offsetLeft <= near).pop();
      setYear(pickedRef.current ?? current?.dataset.year ?? YEARS[0]);
      setEnds((was) => {
        const now = { start: scrollLeft < 8, end: scrollLeft > room - 8 };
        return was.start === now.start && was.end === now.end ? was : now;
      });
    };

    const unpick = () => {
      pickedRef.current = undefined;
    };

    // Dragging with a mouse; touch and trackpads scroll by themselves.
    let grabbed: { x: number; left: number } | undefined;
    const grab = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || (e.target as Element).closest("a")) return;
      if (e.offsetY > box.clientHeight && e.target === box) return; // the scrollbar
      grabbed = { x: e.clientX, left: box.scrollLeft };
    };
    const drag = (e: PointerEvent) => {
      if (!grabbed) return;
      if (Math.abs(e.clientX - grabbed.x) > 4) box.classList.add("is-dragging");
      if (box.classList.contains("is-dragging")) box.scrollLeft = grabbed.left - (e.clientX - grabbed.x);
    };
    const drop = () => {
      grabbed = undefined;
      box.classList.remove("is-dragging");
    };

    read();
    box.addEventListener("scroll", read, { passive: true });
    for (const type of ["pointerdown", "wheel", "keydown"]) box.addEventListener(type, unpick, { passive: true });
    box.addEventListener("pointerdown", grab);
    window.addEventListener("pointermove", drag);
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);
    window.addEventListener("resize", read);
    return () => {
      box.removeEventListener("scroll", read);
      for (const type of ["pointerdown", "wheel", "keydown"]) box.removeEventListener(type, unpick);
      box.removeEventListener("pointerdown", grab);
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointerup", drop);
      window.removeEventListener("pointercancel", drop);
      window.removeEventListener("resize", read);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const box = scrollRef.current;
    pickedRef.current = undefined;
    box?.scrollTo({ left: box.scrollLeft + direction * box.clientWidth * 0.7 });
  };
  const jump = (to: string) => {
    const box = scrollRef.current;
    pickedRef.current = to;
    setYear(to);
    const items = [...(box?.querySelectorAll<HTMLElement>("[data-year]") ?? [])];
    const item = items.find((el) => el.dataset.year === to);
    if (box && item) box.scrollTo({ left: item.offsetLeft - items[0].offsetLeft });
  };

  return (
    <section className="section" id="journey">
      <div className="wrap tl-head" data-reveal>
        <div>
          <h2>The road so far</h2>
        </div>
        <div className="tl-nav">
          <div className="tl-years" role="group" aria-label="Jump to a year">
            {YEARS.map((y) => (
              <button key={y} type="button" aria-current={y === year ? "true" : undefined} onClick={() => jump(y)}>
                {y}
              </button>
            ))}
          </div>
          <div className="tl-arrows">
            <button type="button" aria-label="Earlier" disabled={ends.start} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Later" disabled={ends.end} onClick={() => move(1)}>→</button>
          </div>
        </div>
        <p className="lead">
          From flyers and visiting cards to our own products and client systems on two continents.
          Here is every turn we took to get here.
        </p>
      </div>
      <div className="tl-scroll" ref={scrollRef} tabIndex={0} role="region" aria-label="Our story, scrolls sideways" data-reveal>
        <ol className="tl-track">
          {MILESTONES.map((m, i) => (
            <li className="tl-item" key={`${m.year}-${m.title}`} data-year={m.year} style={{ "--i": i + 1 } as CSSProperties}>
              <span className="tl-dot" aria-hidden="true" />
              <article className="tl-card">
                <p className="tl-when">
                  <b>{m.year}</b> {m.period}
                </p>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                {m.tags && (
                  <ul className="tags">
                    {m.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
          <li className="tl-item tl-final" style={{ "--i": MILESTONES.length + 1 } as CSSProperties}>
            <span className="tl-dot" aria-hidden="true" />
            <article className="tl-card">
              <h3>More progress ahead.</h3>
              <p>
                Our own products live, client systems in production, and a pipeline that keeps filling.
                The best part of this road is the part we haven’t built yet.
              </p>
              <a className="text-link" href="#contact">Build the next one with us</a>
            </article>
          </li>
          <li className="tl-road" aria-hidden="true" style={{ "--n": MILESTONES.length + 2 } as CSSProperties} />
        </ol>
      </div>
    </section>
  );
};

export default Timeline;
