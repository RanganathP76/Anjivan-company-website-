import { Link } from "react-router-dom";
import ErpConsole from "../components/ErpConsole";
import Orbit from "../components/Orbit";
import { ERPS } from "../data/erps";
import { SERVICE_PAGES } from "../data/services";
import { Band, Reveal, Flow, More, Cta } from "../components/ui";

const WHY = [
  ["Our own ERP products", "We develop the software ourselves, so we can explain it, change it and support it."],
  ["Cloud hosted and managed", "No server to buy for our ERPs. We host and look after them."],
  ["Set up around your process", "Start with the modules you need and add more later."],
  ["One team", "Software, websites and social media from the same people."],
];
const DELIVER = [
  ["Understand", "We learn how your institution or business works."],
  ["Plan", "We agree what to set up or build."],
  ["Deliver", "We build, test and launch."],
  ["Support", "We stay available for changes and help."],
];
const MODULES = [...new Set(ERPS.flatMap((e) => e.groups.map(([g]) => g)))];

export default function Home() {
  return (
    <>
      <section className="blaze">
        <div className="wrap blaze-in">
          <div>
            <h1 className="rise">{"ERP software and digital services for growing institutions and businesses".split(" ").map((w, i) => <span key={i}><i style={{ animationDelay: `${i * 70}ms` }}>{w}</i>{" "}</span>)}</h1>
            <p className="lead">We develop ERP products for schools, colleges, hospitals, gyms and salons, and we build websites, custom software and social media presence for businesses.</p>
            <div className="btns">
              <Link to="/products" className="btn btn-white">See our products</Link>
              <Link to="/services" className="btn btn-ghost">Explore services</Link>
            </div>
          </div>
          <Orbit />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>{[...MODULES, ...MODULES].map((m, i) => <span key={i}>{m}</span>)}</div>
      </div>

      <Band title="Five ERPs, one company" text="Pick the one that matches your institution or business.">
        <div className="bento">
          {ERPS.map((e) => (
            <Reveal as="div" key={e.slug}>
              <Link to={`/${e.slug}`} className="tile">
                <h3>{e.short}</h3>
                <p>{e.summary}</p>
                <span>{e.groups.reduce((n, [, l]) => n + l.length, 0)} features in {e.groups.length} modules</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Band>

      <Band tone="cream" title="Look inside" text="Watch the modules of each ERP, or choose one yourself.">
        <div className="stage"><ErpConsole /></div>
      </Band>

      <Band title="What you get when you work with us">
        <div className="duo">
          {WHY.map(([t, d]) => <Reveal key={t}><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </Band>

      <Band tone="sand" title="We also build and manage for you">
        <div className="grid3">
          {SERVICE_PAGES.map((s) => (
            <Reveal key={s.slug} className="lift">
              <h3>{s.name}</h3>
              <p style={{ marginBottom: 16 }}>{s.summary}</p>
              <ul className="chips" style={{ marginBottom: 20 }}>{s.groups.map(([g]) => <li key={g}>{g}</li>)}</ul>
              <More to={`/services/${s.slug}`}>Learn more</More>
            </Reveal>
          ))}
        </div>
      </Band>

      <Band title="How we work">
        <Flow items={DELIVER} />
      </Band>


      <Cta title="Tell us what you need" text="An ERP demo, a new website or help with social media." label="Contact us" />
    </>
  );
}
