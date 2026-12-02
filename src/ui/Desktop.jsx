import React from "react";
import { ArrowUpRight, DownloadSimple, GithubLogo } from "@phosphor-icons/react";
import { desktop } from "../content";
import { RevealText, Reveal } from "./util";

// Keymew: the open-source desktop app. Same building blocks as the platform section.
export default function Desktop() {
  return (
    <section id="desktop" className="section desktop">
      <div className="wrap">
        <div className="plat-head">
          <p className="eyebrow">Open source · desktop</p>
          <RevealText className="h2" text={desktop.headline} />
          <p className="lede">{desktop.intro}</p>
          <div className="head-cta">
            <a className="btn btn-primary" href={desktop.site} target="_blank" rel="noreferrer">
              Try the live cat <ArrowUpRight size={18} weight="bold" />
            </a>
            <a className="btn btn-ghost" href={desktop.releases} target="_blank" rel="noreferrer">
              <DownloadSimple size={18} weight="bold" /> Downloads
            </a>
            <a className="btn btn-ghost" href={desktop.repo} target="_blank" rel="noreferrer">
              <GithubLogo size={18} weight="fill" /> Source
            </a>
          </div>
        </div>
        <Reveal className="desktop-shot">
          <img
            src={desktop.image}
            alt="Keymew in its four art styles: soft, flat, sketch and sticker, typing, patted and asleep at a little keyboard."
            width="1600"
            height="364"
            loading="lazy"
          />
        </Reveal>
        <div className="pgroups desktop-groups">
          {desktop.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08} className="pgroup">
              <h3 className="h3">{g.title}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
