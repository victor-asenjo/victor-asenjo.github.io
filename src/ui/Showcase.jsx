import React from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { apps } from "../content";
import { Reveal, RevealText } from "./util";

export default function Showcase({ onOpenApp }) {
  return (
    <section className="section wrap selection" id="apps">
      <RevealText className="h2" text="Selected work" />
      <nav aria-label="Project categories">
        <a href="#all-apps">Apps</a>
        <a href="#platform">Platform</a>
        <a href="#desktop">Desktop</a>
        <a href="#web">Web</a>
      </nav>
      {apps.filter((app) => app.featured).map((app) => (
        <Reveal key={app.slug}>
          <button className={`feature feature-${app.slug}`} onClick={() => onOpenApp(app.slug)}>
            <span className="feature-art">
              <img src={app.shots[1]} alt="" loading="lazy" decoding="async" />
              <img src={app.shots[0]} alt="" loading="lazy" decoding="async" />
            </span>
            <strong>{app.name} <ArrowUpRight size={24} /></strong>
            {app.tagline}
          </button>
        </Reveal>
      ))}
    </section>
  );
}
