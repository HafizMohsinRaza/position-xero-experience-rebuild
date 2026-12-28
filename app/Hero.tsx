import { base, news } from "./data";

export function Construction() {
  return (
    <div className="construction" aria-hidden>
      <svg viewBox="-50 -43.5 100 87" fill="none">
        <g className="guides">
          <path d="M-130 -43.5H130M-130 -14H130M-130 0H130M-130 14H130M-130 43.5H130M-130 46H130" />
          {[-3, 0, 3].map((d) => (
            <path
              key={d}
              transform={"translate(0 " + d + ")"}
              d="M-140 -122L140 122M-140 122L140 -122"
            />
          ))}
          <g strokeDasharray="1 1">
            <path d="M-50 -59V84M0 -59V84M50 -59V84M-70 -70L70 70M-70 70L70 -70" />
            <circle cy="4.5" r="29" />
            <circle cy="4.5" r="58" />
          </g>
        </g>
        <path
          className="outlineX"
          pathLength="1"
          d="M-50 -43.5H-16L0 -29.5 16 -43.5H50V-14L34 0 50 14V43.5H16L0 29.5 -16 43.5H-50V14L-34 0 -50 -14Z"
        />
        <path className="axis" d="M-19 0H19" />
      </svg>
      <span>Web development &amp; SEO for service businesses.</span>
    </div>
  );
}

export function Hero() {
  return (
    <>
      <div data-pane="-1,.235" className="hero">
        <div className="introText">
          <small>Specialists in</small>
          <h1>
            Web design
            <br />
            <em>and SEO.</em>
          </h1>
          <p>
            Websites that bring in enquiries, and search work that gets you
            found.
          </p>
          <a className="pill" href={base + "/packages"}>
            See the packages
          </a>
        </div>
        <div className="news">
          <b>NEWS</b>
          {news.map(([day, title, path]) => (
            <a key={day} href={base + "/blog/" + path}>
              <time>2026 12.{day}</time>
              {title}
            </a>
          ))}
        </div>
        <span className="scroll">Scroll to explore</span>
      </div>
      <section className="offer" data-pane=".235,1.37">
        <h2>
          Web design and SEO
          <br />
          <em>for South African businesses</em>
        </h2>
        <p>
          For South African service businesses: websites that turn visitors into
          enquiries, and SEO that gets you found on Google and in AI answers.
          Ads for leads sooner.
        </p>
        <div className="disciplines">
          {["Web development", "Search & AI visibility", "Lead systems"].map(
            (s) => (
              <small key={s}>{s}</small>
            ),
          )}
        </div>
        <p>
          Position zero is the answer above the answers: the snippet Google
          reads out, the source ChatGPT names.
        </p>
        <a href={base + "/packages"} className="pill">
          Your website built free: see the packages
        </a>
      </section>
      <div className="demand" data-pane="1.32,3.45">
        Right now, someone within 16 km of you is searching for exactly what you
        do.<p>They’ll call whoever looks like the answer.</p>Today that’s an ad,
        a map pin, and increasingly a sentence an AI wrote about your
        competitor.<small>Position zero is where that decision gets made</small>
      </div>
    </>
  );
}
