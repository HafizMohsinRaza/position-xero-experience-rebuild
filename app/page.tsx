"use client";
import { useEffect, useRef, useState } from "react";
import Calculator from "./Calculator";
import End from "./End";
import { base, wa, links, projects, news, chapters, method } from "./data";
import { animate } from "./timeline";

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const [menu, toggle] = useState(false);
  useEffect(() => animate(root.current!), []);
  useEffect(() => {
    if (!menu) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [menu]);
  const paths: Record<string, string> = {
    "Web Development": "web-design-south-africa",
    SEO: "seo-south-africa",
    "Something more?": "packages",
    Ads: "packages",
  };
  const link = (n: string) => (
    <a
      key={n}
      href={
        n === "Home"
          ? "/"
          : n === "WhatsApp us"
            ? wa
            : base + "/" + (paths[n] || n.toLowerCase().replaceAll(" ", "-"))
      }
    >
      {n}
    </a>
  );
  return (
    <main>
      <section ref={root} className="journey">
        <div className="stage">
          <div className="backup">XERO</div>
          <canvas aria-hidden />
          <div className="light" />
          <header>
            <a className="brand" href="#top">
              <i />
              POSITION XERO
            </a>
            <nav>{links.map(link)}</nav>
            <a href={wa} className="pill">
              WhatsApp us
            </a>
            <button
              className="hamburger"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            />
          </header>
          <div className="drawer" inert={!menu} data-open={menu}>
            {[
              "Home",
              "Packages",
              "How we work",
              "Web Development",
              "SEO",
              "Something more?",
              "Ads",
              "Blog",
              "Work",
              "About",
              "Cognexa",
              "WhatsApp us",
            ].map(link)}
            <div className="social">
              {link("Blog")}
              <a href="https://instagram.com/positionxero">Instagram</a>
              <a href="https://tiktok.com/@positionxero">TikTok</a>
              <a href="https://linkedin.com/company/position-xero">LinkedIn</a>
            </div>
          </div>
          <div data-pane="-1,1.22" className="hero">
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
          <div className="demand" data-pane=".82,3.45">
            Right now, someone within 16 km of you is searching for exactly what
            you do.<p>They’ll call whoever looks like the answer.</p>Today
            that’s an ad, a map pin, and increasingly a sentence an AI wrote
            about your competitor.
            <small>Position Xero · Web development & SEO</small>
          </div>
          <div className="gallery" data-pane="3.1,10.55">
            {projects.map(([title, , copy, color], i) => (
              <a
                className={"preview art" + i}
                style={{ "--tint": color } as React.CSSProperties}
                href={i ? base + "/work" : "https://cognexa.co.za"}
                key={title}
              >
                <b>{title}</b>
                <div className="art" />
                <h2>{copy}</h2>
                <span>{i === 2 ? "Shop Categories" : "Explore →"}</span>
              </a>
            ))}
          </div>
          {projects.map(([title, desc, , , tag], i) => (
            <div
              className="work"
              key={title}
              data-pane={3.25 + i * 0.9 + "," + (4.32 + i * 0.9)}
            >
              <small>Selected work　 /　 0{i + 1}</small>
              <h2>
                <a href={i ? base + "/work" : "https://cognexa.co.za"}>
                  {title}
                </a>
              </h2>
              <p>{desc}</p>
              <small>{tag}</small>
            </div>
          ))}
          <div className="zero editorial" data-pane="10.14,12.68">
            <h2>Position zero</h2>
            {[
              "Every enquiry is tracked.",
              "Reports show cost per lead.",
              "We judge the work by enquiries.",
            ].map((s, i) => (
              <h3 key={s}>
                <small>0{3 - i}</small>
                {s}
              </h3>
            ))}
            <p>
              Position zero is the answer above the answers. That’s where we put
              service businesses.
            </p>
          </div>
          <div className="tool" data-pane="12.22,15.57">
            <Calculator />
          </div>
          <div className="method editorial" data-pane="15.37,18.46">
            <h2>The first 90 days</h2>
            <div>
              {method.map(([name, desc], i) => (
                <article key={name}>
                  <small>
                    0{i + 1} / {name}
                  </small>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
            <p>Written down before you sign. No twelve-month lock-in.</p>
          </div>
          <div className="flare" data-pane="18.1,20.12" />
          {[
            [
              "Web development",
              "Websites built for leads",
              "Websites and landing pages we design and build in code. Quick to load, clear in the first screen, and one enquiry away from a tracked lead.",
              "The page every lead lands on, and you own it.",
            ],
            [
              "AI + traditional SEO",
              "Search & AI visibility",
              "Search work for Google results, AI Overviews and the answers ChatGPT and Perplexity give, so the people searching for your service can find you.",
              "Position zero on Google. Named source in AI answers.",
            ],
          ].map(([tag, title, desc, note], i) => (
            <div
              className="service"
              key={tag}
              data-pane={i ? "22.98,25.96" : "19.98,23.17"}
            >
              <div className="screen">
                <small>{i ? "AI ANSWER" : "Austek."}</small>
                <h2>{i ? "Your business" : "Welds that hold."}</h2>
                <hr />
                <hr />
                <hr />
              </div>
              <article>
                <small>
                  0{i + 1} / {tag}
                </small>
                <h2>{title}</h2>
                <p>{desc}</p>
                <small>{note}</small>
              </article>
            </div>
          ))}
          <div className="cognexa" data-pane="25.5,29">
            <small>Where our AI search work comes from</small>
            <h2>
              <a href="https://cognexa.co.za">
                Cognexa <em>↗</em>
              </a>
            </h2>
            <p>
              We build AI systems for a living. That’s our second company,
              cognexa.co.za. It’s why optimising for AI answers is part of every
              site we build.
            </p>
            <small>
              Automation
              <br />
              AI search optimisation
              <br />
              Custom AI builds
            </small>
          </div>
          <div className="steps" data-pane=".5,25.85">
            {chapters.map((c) => (
              <button key={c}>{c}</button>
            ))}
          </div>
          <div className="loader" aria-hidden>
            <svg viewBox="0 0 100 87">
              <path d="M0 0H34L50 14 66 0H100V30L84 43.5 100 57V87H66L50 73 34 87H0V57L16 43.5 0 30Z" />
            </svg>
            <i />
          </div>
        </div>
      </section>
      <End />
    </main>
  );
}
