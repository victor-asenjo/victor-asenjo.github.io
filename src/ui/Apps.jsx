import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { apps, links } from "../content";
import { Reveal, RevealText, spotlight } from "./util";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "game", label: "Games" },
  { id: "tool", label: "Tools" },
];

// Bento spans on a 6-column grid. Rows: 3+3, then three 2+2+2 rows. Only used while filter is "all".
// Every row must add up to 6; an app missing here falls back to 2.
const SPAN = { impostor: 3, skein: 3, sushin: 2, glutiscan: 2, altitude: 2, candil: 2, "lunar-dustup": 2, "ball-roundup": 2, alertas: 2, rarito: 2, lamp: 2 };

function Icon({ app, near, size = 56 }) {
  if (app.icon) {
    return (
      <motion.img layoutId={`icon-${app.slug}`} className="app-icon" src={near ? app.icon : undefined} alt="" width={size} height={size} decoding="async" style={{ width: size, height: size }} />
    );
  }
  return (
    <motion.span layoutId={`icon-${app.slug}`} className="app-icon app-icon-fallback" style={{ width: size, height: size }} aria-hidden="true">
      {app.name[0]}
    </motion.span>
  );
}

// Apps with `fan: true` show three real screenshots fanned out on their own brand background (`fanBg`).
function Media({ app, near }) {
  if (app.fan && app.shots) {
    return (
      <div className="media media-fan" aria-hidden="true" style={app.fanBg ? { "--fan-bg": app.fanBg } : undefined}>
        {near && app.shots.slice(0, 3).map((s, i) => (
          <img key={s} src={s} alt="" decoding="async" className={`fan fan-${i}`} />
        ))}
      </div>
    );
  }
  if (app.feature) {
    return (
      <div className="media media-feature" aria-hidden="true">
        {near && <img src={app.feature} alt="" decoding="async" />}
      </div>
    );
  }
  return null;
}

function Card({ app, span, onOpen }) {
  const ref = useRef(null);
  // Native lazy loading can fetch the entire grid on tablets before the first scroll.
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const hasMedia = (app.fan && app.shots) || app.feature;
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="app-cell"
      style={{ "--span": span }}
    >
      <button type="button" className={`app-card ${hasMedia ? "has-media" : ""} tone-${app.slug}`} onPointerMove={spotlight} onClick={() => onOpen(app.slug)}>
        <Media app={app} near={near} />
        <div className="app-body">
          <div className="app-head">
            <Icon app={app} near={near} />
            <div className="app-badges">
              <span className="tag">{app.kind === "game" ? "Game" : "Tool"}</span>
              {app.status === "coming-soon" && <span className="tag">Coming soon</span>}
            </div>
          </div>
          <h3 className="app-name">{app.name}</h3>
          <p className="app-tagline">{app.tagline}</p>
          <div className="app-foot">
            <span className="stack">{app.stack.slice(0, 3).join(", ")}</span>
            <span className="open-hint">
              Details <ArrowUpRight size={16} weight="bold" />
            </span>
          </div>
        </div>
      </button>
    </motion.li>
  );
}

// The goose, the chick and the rubber duck from the elPagès apps live in this section. Their code loads only when
// the section comes near the viewport (dynamic import), so it never weighs on the first paint.
function useFarm(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    let stop = null;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        import("../farm/farm.js").then((m) => {
          if (!cancelled) stop = m.startFarm(el);
        });
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      if (stop) stop();
    };
  }, [ref]);
}

export default function Apps({ onOpenApp }) {
  const sectionRef = useRef(null);
  useFarm(sectionRef);
  const [filter, setFilter] = useState("all");
  const list = useMemo(() => apps.filter((a) => filter === "all" || a.kind === filter), [filter]);
  const counts = useMemo(
    () => ({ all: apps.length, game: apps.filter((a) => a.kind === "game").length, tool: apps.filter((a) => a.kind === "tool").length }),
    []
  );

  return (
    <section id="all-apps" className="section farm-world" ref={sectionRef}>
      <div className="wrap">
        <Reveal className="section-head">
          <RevealText className="h2" text="App library" />
          <p className="studio">
            <img src="/brand/elpages-mark.svg" alt="" width="32" height="32" loading="lazy" />
            <span>
              I publish my apps through{" "}
              <a href={links.playStoreDev} target="_blank" rel="noreferrer">
                elPagès
              </a>
              , my independent studio in Barcelona. I make everyday tools and games that make a whole table{" "}
              <button type="button" className="mf-laugh" onClick={() => import("../farm/farm.js").then((m) => m.parade())}>laugh.</button>
            </span>
          </p>
        </Reveal>

        <Reveal className="filters" delay={0.05}>
          <div className="filter-tabs" role="tablist" aria-label="Filter apps">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`chip ${filter === f.id ? "is-on" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {filter === f.id && <motion.span layoutId="filter-pill" className="chip-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="chip-label">
                {f.label} <span className="chip-count">{counts[f.id]}</span>
              </span>
            </button>
          ))}
          </div>
          <a className="link-arrow" href={links.appsHub} target="_blank" rel="noreferrer">
            All apps and their pages <ArrowUpRight size={16} weight="bold" />
          </a>
          <a className="link-arrow" href={links.playStoreDev} target="_blank" rel="noreferrer">
            Developer page <ArrowUpRight size={16} weight="bold" />
          </a>
        </Reveal>

        <motion.ul layout className={`app-grid ${filter === "all" ? "is-bento" : "is-even"}`}>
          <AnimatePresence mode="popLayout">
            {list.map((a) => (
              <Card key={a.slug} app={a} span={filter === "all" ? SPAN[a.slug] ?? 2 : 2} onOpen={onOpenApp} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
