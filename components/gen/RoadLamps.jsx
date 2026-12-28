export default function RoadLamps({ items }) {
  return (
    <ul className="lumen lumen-road">
      <li className="lum off">
        <div className="lamp" aria-hidden="true">
          <span className="beam" />
          <svg className="iso" viewBox="0 0 120 100" aria-hidden="true">
            <polygon className="l" points="23.6,37 36.6,44.5 36.6,54.5 23.6,47" />
            <polygon className="r" points="57.4,32.5 36.6,44.5 36.6,54.5 57.4,42.5" />
            <polygon points="44.4,25 57.4,32.5 36.6,44.5 23.6,37" />
            <polygon className="l" points="36.6,32.5 49.6,40 49.6,62 36.6,54.5" />
            <polygon className="r" points="70.4,28 49.6,40 49.6,62 70.4,50" />
            <polygon points="57.4,20.5 70.4,28 49.6,40 36.6,32.5" />
            <polygon className="l" points="49.6,28 62.6,35.5 62.6,69.5 49.6,62" />
            <polygon className="r" points="83.4,23.5 62.6,35.5 62.6,69.5 83.4,57.5" />
            <polygon points="70.4,16 83.4,23.5 62.6,35.5 49.6,28" />
            <polygon className="l" points="62.6,23.5 75.6,31 75.6,77 62.6,69.5" />
            <polygon className="r" points="96.4,19 75.6,31 75.6,77 96.4,65" />
            <polygon className="hot" points="83.4,11.5 96.4,19 75.6,31 62.6,23.5" />
            <path className="tick" d="M35.8 16L80.8 0" />
            <path className="tick" d="M70.4 -4L80.8 0L77.3 10" />
          </svg>
          <span className="groove" />
        </div>
        <h4>{items[0][0]}</h4>
        <p>{items[0][1]}</p>
        <button type="button" className="switch-lamp" role="switch" aria-checked="false" aria-label={"Light up: " + items[0][0]}>
          <i />
        </button>
      </li>
      <li className="lum off">
        <div className="lamp" aria-hidden="true">
          <span className="beam" />
          <svg className="iso" viewBox="0 0 120 100" aria-hidden="true">
            <polygon className="l" points="18.4,38 80.8,74 80.8,80 18.4,44" />
            <polygon className="r" points="101.6,62 80.8,74 80.8,80 101.6,68" />
            <polygon points="39.2,26 101.6,62 80.8,74 18.4,38" />
            <path className="ln" d="M25.4 48L25.4 42" />
            <path className="ln" d="M37.5 55L37.5 49" />
            <path className="ln" d="M49.6 62L49.6 56" />
            <path className="ln" d="M61.7 69L61.7 63" />
            <path className="ln" d="M73.9 76L73.9 70" />
            <polygon className="l" points="32.3,26 49.6,36 49.6,54 32.3,44" />
            <polygon className="r" points="66.9,26 49.6,36 49.6,54 66.9,44" />
            <polygon points="49.6,16 66.9,26 49.6,36 32.3,26" />
            <polygon className="l" points="58.3,41 75.6,51 75.6,69 58.3,59" />
            <polygon className="r" points="92.9,41 75.6,51 75.6,69 92.9,59" />
            <polygon className="hot" points="75.6,31 92.9,41 75.6,51 58.3,41" />
            <path className="ln" d="M58.3 21L40.9 31L40.9 49" />
            <path className="tick" d="M56.5 6L77.3 18" />
            <path className="tick" d="M76.5 11.5L77.3 18L66.1 17.5" />
          </svg>
          <span className="groove" />
        </div>
        <h4>{items[1][0]}</h4>
        <p>{items[1][1]}</p>
        <button type="button" className="switch-lamp" role="switch" aria-checked="false" aria-label={"Light up: " + items[1][0]}>
          <i />
        </button>
      </li>
      <li className="lum off">
        <div className="lamp" aria-hidden="true">
          <span className="beam" />
          <svg className="iso" viewBox="0 0 120 100" aria-hidden="true">
            <polygon className="l" points="11.5,51 60,79 60,84 11.5,56" />
            <polygon className="r" points="108.5,51 60,79 60,84 108.5,56" />
            <polygon points="60,23 108.5,51 60,79 11.5,51" />
            <polygon className="l" points="28.8,42 60,60 60,65 28.8,47" />
            <polygon className="r" points="91.2,42 60,60 60,65 91.2,47" />
            <polygon points="60,24 91.2,42 60,60 28.8,42" />
            <polygon className="l" points="40.9,25 60,36 60,47 40.9,36" />
            <polygon className="r" points="79.1,25 60,36 60,47 79.1,36" />
            <polygon points="60,14 79.1,25 60,36 40.9,25" />
            <polygon className="l" points="40.9,11 60,22 60,33 40.9,22" />
            <polygon className="r" points="79.1,11 60,22 60,33 79.1,22" />
            <polygon points="60,0 79.1,11 60,22 40.9,11" />
            <polygon className="l" points="40.9,2 60,13 60,19 40.9,8" />
            <polygon className="r" points="79.1,2 60,13 60,19 79.1,8" />
            <polygon className="hot" points="60,-9 79.1,2 60,13 40.9,2" />
            <path className="ln" d="M44.4 35L44.4 31" />
            <path className="ln" d="M44.4 21L44.4 17" />
            <path className="ln" d="M48.7 37.5L48.7 33.5" />
            <path className="ln" d="M48.7 23.5L48.7 19.5" />
            <path className="ln" d="M53.1 40L53.1 36" />
            <path className="ln" d="M53.1 26L53.1 22" />
          </svg>
          <span className="groove" />
        </div>
        <h4>{items[2][0]}</h4>
        <p>{items[2][1]}</p>
        <button type="button" className="switch-lamp" role="switch" aria-checked="false" aria-label={"Light up: " + items[2][0]}>
          <i />
        </button>
      </li>
    </ul>
  );
}
