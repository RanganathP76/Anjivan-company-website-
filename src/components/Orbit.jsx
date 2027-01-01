import { Link } from "react-router-dom";
import { ERPS } from "../data/erps";

// The five ERPs circling Anjivan. Hover to pause.
export default function Orbit() {
  return (
    <div className="orbit">
      <div className="ring r1" /><div className="ring r2" />
      <div className="core">Anji<br />van</div>
      <div className="spin">
        {ERPS.map((e, i) => (
          <div key={e.slug} className="arm" style={{ "--a": `${(360 / ERPS.length) * i}deg` }}>
            <div className="keep">
              <Link to={`/${e.slug}`} className="planet">{e.short.replace(" ERP", "")}<small>ERP</small></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
