import Image from "next/image";
import { base, wa } from "./data";
const blogImages = ["enquiries", "pricing", "analytics"];
type Group = [string, string, string, string[][]];
const groups: Group[] = [
  [
    "The problem",
    "Where the leads go missing",
    "",
    [
      [
        "“Website looks great but doesn’t convert”",
        "A site can look beautiful, cost a lot and still bring in no leads. We build pages engineered to turn visits into enquiries.",
      ],
      [
        "“Invisible on Google and AI search”",
        "If you’re missing from page one or the answers people get from ChatGPT and Perplexity, your competitors get the call. We help customers find your business.",
      ],
      [
        "“Running ads but not getting leads”",
        "Clicks without conversions mean bad targeting, bad copy or a broken funnel. We fix each one, from the ad to the enquiry.",
      ],
    ],
  ],
  [
    "What we do",
    "The website and the search come first",
    "Your leads land on your website and find it through search, so that’s where we start. Lead generation and ads follow.",
    [
      [
        "Web development & landing pages",
        "Websites built in code and landing pages that load fast, say what you do in the first screen, and turn visitors into leads.",
        "web-design-south-africa",
      ],
      [
        "AI & traditional SEO",
        "Search work for Google results and the answers ChatGPT, Perplexity and Gemini give, so the people searching for your services find you.",
        "seo",
      ],
      [
        "LLM SEO",
        "Optimise your brand to appear in AI-generated answers, so it’s the one the assistant recommends.",
        "seo",
      ],
      [
        "Something bigger",
        "Online stores, bigger or multi-location websites and immersive builds, priced on your brief.",
        "packages",
      ],
      [
        "Google Ads",
        "Search, Display, Shopping and YouTube for when you need leads sooner than SEO can bring them, sent to a page that converts.",
        "packages",
      ],
      [
        "Meta Ads",
        "Facebook & Instagram campaigns that target your exact buyer persona and turn scrollers into qualified enquiries.",
        "packages",
      ],
    ],
  ],
  [
    "Why Position Xero",
    "Why businesses work with us",
    "",
    [
      [
        "Measured in leads and revenue",
        "We measure cost per lead, return on ad spend and revenue rather than impressions and reach, so every decision ties back to your business.",
      ],
      [
        "No lock-in contracts",
        "Month-to-month agreements only. We earn your business every single month with results, and we never tie you down.",
      ],
      [
        "Full transparency",
        "You see every rand spent and every decision we make, in plain-English reports.",
      ],
    ],
  ],
  [
    "Our process",
    "Up and running in 3 steps",
    "There’s no long onboarding. This is what happens between your first message and your site going live.",
    [
      [
        "Say hello on WhatsApp",
        "Tell us about your business and what you need. We point you to the package that fits, or price your brief if it’s bigger.",
        "",
        "No forms or calls needed. We reply within 24 hours.",
      ],
      [
        "Your plan, in writing",
        "Pick a package, or for bigger work we write down what we’ll build, the price and the timeline before you sign.",
        "",
        "Nothing starts until you’ve said yes.",
      ],
      [
        "Live, then looked after",
        "We build it, put it live and keep looking after it, with the changes, posts and reports your package includes.",
        "",
        "Package sites go live within 7 days of getting your details.",
      ],
    ],
  ],
  [
    "Industries",
    "Industries we serve",
    "The kinds of businesses we already build for, from the sites on our work page.",
    [
      ["Service businesses & trades"],
      ["Healthcare practices"],
      ["Online stores"],
      ["Industrial & engineering"],
    ],
  ],
  [
    "Markets",
    "Where we work",
    "We work with businesses across South Africa, and we’re based in Centurion. Everything happens online, from the first conversation to launch and reporting.",
    [
      [
        "SEO, South Africa",
        "Local SEO for South African service businesses, how to read an SEO quote, and how AI answers pick which businesses to recommend.",
        "seo-south-africa",
      ],
      [
        "Web developers, South Africa",
        "Every package site coded by hand from our own designs, built free, then from $49.90 a month, live in seven days.",
        "web-design-south-africa",
      ],
      [
        "Click-to-WhatsApp ads",
        "WhatsApp is how South Africa does business. Meta campaigns that open a chat instead of asking for a form submission.",
        "packages",
      ],
      [
        "Pretoria & Centurion",
        "Websites built in code for Pretoria and Centurion businesses, built free, then from $49.90 a month.",
        "web-design-pretoria",
      ],
      [
        "Johannesburg & East Rand",
        "Websites for Johannesburg, Sandton and East Rand businesses, built free, then from $49.90 a month.",
        "web-design-johannesburg",
      ],
      [
        "AI SEO, South Africa",
        "Getting your facts into ChatGPT, Google AI Overviews and Perplexity answers, with search work built into your website.",
        "ai-seo-south-africa",
      ],
    ],
  ],
  [
    "From the blog",
    "Latest posts",
    "Plain answers to the questions businesses ask before they spend on a website or SEO.",
    [
      [
        "Visitors but No Enquiries? Where to Look",
        "Your site gets visits and the phone stays quiet. How to check who is arriving, whether they can reach you and which pages lose them.",
        "blog/website-visitors-no-enquiries",
        "Web design",
      ],
      [
        "What a Website Costs in South Africa",
        "Once-off quotes and monthly packages side by side, with sourced rand prices and the three-year total.",
        "web-design-prices-south-africa",
        "Guide",
      ],
      [
        "What Is AI SEO? A Plain Guide",
        "What Google, OpenAI and Perplexity say they need, how to measure visibility and what a South African business can do today.",
        "blog/what-is-ai-seo",
        "AI SEO",
      ],
    ],
  ],
];
const routes: Record<string, string> = {
  Home: "/",
  "SEO Packages": "/seo",
  "Web Design Prices": "/web-design-prices-south-africa",
  "Privacy Policy": "/privacy",
  "Contact us": "/contact",
};
const link = (name: string) => (
  <a
    key={name}
    href={
      name === "Home"
        ? "/"
        : base + (routes[name] || "/" + name.toLowerCase().replaceAll(" ", "-"))
    }
  >
    {name}
  </a>
);
export default function End() {
  return (
    <>
      <div className="details">
        <section>
          <small>Who you’re working with</small>
          <h2>Founder-led, with open-book reporting</h2>
          <div className="stats">
            {[
              "100%|Open-book reporting on every rand",
              "24h|Typical reply time",
              "0|Long-term contracts",
              "7 days|To launch a package site",
            ].map((s) => (
              <div key={s}>
                <h3>{s.split("|")[0]}</h3>
                {s.split("|")[1]}
              </div>
            ))}
          </div>
          <div className="founders">
            <div className="studio">
              <Image
                src="/images/studio.webp"
                alt="Illustration of two designers at a studio workstation"
                fill
                unoptimized
              />
            </div>
            <div>
              <p>
                Position Xero is founder-led. Ronnie James Botes and Keegan
                Shane Haumann started it and still run it from Centurion,
                Gauteng. We build websites for service businesses and help
                customers find them through Google and AI search. We report on
                the enquiries that come through your website, phone and
                WhatsApp, so you can see what each lead costs.
              </p>
              <p>
                Our AI edge comes from our second company,{" "}
                <a href={base + "/cognexa"}>Cognexa</a>, where we build AI
                solutions for businesses. That work informs how we structure
                your site for search.
              </p>
              <blockquote>
                Don’t take our word for it. Audit us. Run positionxero.com
                through any SEO auditor (try SEOptimer) and look at how the site
                performs. Check the mobile experience, the speed of the pages
                and how easily search engines can read what we do.
              </blockquote>
              <p>
                Every step is written down before you sign.{" "}
                <a href={base + "/how-we-work"}>Here’s your first 90 days.</a>
              </p>
              <a className="pill outline" href={base + "/about"}>
                Our Full Story →
              </a>{" "}
              <a className="pill" href={base + "/contact"}>
                Work With Us →
              </a>
            </div>
          </div>
        </section>
        {groups.map(([tag, title, summary, cards], i) => (
          <section key={tag}>
            <small>{tag}</small>
            <h2>{title}</h2>
            {summary && <p>{summary}</p>}
            <div className={"cards group" + i}>
              {cards.map(([heading, text, url, note], j) => {
                const Tag = url ? "a" : "article";
                return (
                  <Tag key={heading} href={url ? base + "/" + url : undefined}>
                    {(i === 0 || i === 3) && <small>0{j + 1}</small>}
                    {i === 6 && (
                      <>
                        <div className="cover">
                          <Image
                            src={"/images/" + blogImages[j] + ".webp"}
                            alt=""
                            fill
                            unoptimized
                          />
                        </div>
                        <small>{note}</small>
                      </>
                    )}
                    <h3>{heading}</h3>
                    {text && <p>{text}</p>}
                    {i === 3 && <small>{note}</small>}
                    {url && (
                      <em>
                        {i === 6
                          ? [
                              "Read the guide \u2192",
                              "Read the breakdown \u2192",
                              "Read the analysis \u2192",
                            ][j]
                          : "\u2197"}
                      </em>
                    )}
                  </Tag>
                );
              })}
            </div>
            {i === 1 && (
              <div className="actions">
                <a href={base + "/packages"} className="pill">
                  See the packages →
                </a>{" "}
                <a className="pill outline" href={wa}>
                  WhatsApp us →
                </a>
              </div>
            )}
            {i === 6 && (
              <div className="actions">
                <a className="pill" href={base + "/blog"}>
                  Read the blog →
                </a>
              </div>
            )}
          </section>
        ))}
      </div>
      <div className="last">
        <i />
        <article>
          <h2>Your free website, built in code.</h2>
          <p>
            We build it free, then from $49.90 a month to host it and look after
            it. No contract. Bigger projects are priced on your brief.
          </p>
          <a className="pill" href={base + "/packages"}>
            See the packages
          </a>
          <p>
            Or call <a href="tel:+27662412155">+27 66 241 2155</a>
          </p>
          <p>
            Just need a website?{" "}
            <a href={base + "/packages"}>See our packages</a>
          </p>
          <small>Centurion, Gauteng · We reply within 24 hours</small>
        </article>
      </div>
      <footer>
        <div className="columns">
          <div>
            {["Home", "Packages", "Blog", "Work", "SEO Packages"].map(link)}
          </div>
          <div>
            {["About", "Cognexa", "Contact", "How We Work", "FAQ"].map(link)}
          </div>
          <div>
            Markets
            {[
              "Web Design South Africa",
              "Web Design Pretoria",
              "SEO South Africa",
              "Web Design Johannesburg",
            ].map(link)}
            <a href="tel:+27662412155">+27 66 241 2155</a>
          </div>
          <details open>
            <summary>Links ▾</summary>
            {link("Blog")}
            {link("Web Design Prices")}
            <div className="social">
              <a href="https://www.instagram.com/positionxero">Instagram</a>
              <a href="https://www.tiktok.com/@positionxero">TikTok</a>
              <a href="https://www.linkedin.com/company/position-xero/">
                LinkedIn
              </a>
              <a href="https://www.sortlist.com/agency/position-xero">
                Sortlist
              </a>
            </div>
          </details>
        </div>
        <p>
          {link("Contact")} ↗　 {link("Contact us")} ↗
        </p>
        <p>
          {link("Privacy Policy")}　{link("Terms")}
        </p>
        <small>© 2026 Position Xero · Centurion, Gauteng, South Africa</small>
      </footer>
    </>
  );
}
