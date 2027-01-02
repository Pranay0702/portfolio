import { about, facts, intro } from "../data/about";
import { caseStudy, education, resume, work } from "../data/career";
import { contacts } from "../data/contact";
import { machines } from "../data/machines";
import { core, skills } from "../data/skills";
import { CopyEmail } from "./Bits";
import Cabinet from "./Cabinet";
import ContactForm from "./ContactForm";
import Guide from "./Guide";
import NightSky from "./NightSky";
import Projects from "./Projects";
import SoundButton from "./SoundButton";
import Sprite from "./Sprite";
import Terrain from "./Terrain";

const email = contacts.find((c) => c.label === "Email");
const others = contacts.filter((c) => c !== email);
const outside = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {});

const sections = [
  { id: "top", label: "Start" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
  { id: "games", label: "Games" },
];

export default function Portfolio({ away }) {
  return (
    <div className="world" inert={away}>
      <a className="skip" href="#about">Skip to content</a>
      <Guide sections={sections} />

      <main>
        <section id="top" className="hero">
          <NightSky />
          <div className="wrap">
            <h1>Pranay <span>Shakya</span></h1>
            <p className="role">Full-stack software engineer in Kathmandu, Nepal</p>
            <p className="intro">{intro}</p>
            <div className="go">
              <a className="btn" href="#projects">See my work</a>
              {resume && <a className="btn plain" href={resume} target="_blank" rel="noreferrer">Resume</a>}
              {others.map((c) => (
                <a key={c.label} className="btn plain" href={c.href} {...outside(c.href)}>{c.label}</a>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="deep soil">
          <Terrain kind="soil" />
          <div className="wrap">
            <h2>About me</h2>
            <div className="about">
              <div className="panel player">
                <div className="portrait"><Sprite name="player" /></div>
                <dl>{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
              </div>
              <div className="panel story">
                {about.map((a) => <div key={a.title}><h3>{a.title}</h3><p>{a.text}</p></div>)}
              </div>
            </div>
            {work.length > 0 && (
              <div className="panel" id="work">
                <h3>Banking and remittance work</h3>
                <ul className="points">{work.map((w) => <li key={w}>{w}</li>)}</ul>
              </div>
            )}
            {caseStudy && (
              <article className="panel" id="case-study">
                <h3>{caseStudy.title}</h3>
                <p className="case-intro">{caseStudy.intro}</p>
                <ol className="steps">
                  {caseStudy.steps.map((s) => <li key={s.title}><b>{s.title}</b>{s.text}</li>)}
                </ol>
                <dl className="safeguards">
                  {caseStudy.points.map((x) => <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}
                </dl>
                <p className="summary">{caseStudy.result}</p>
              </article>
            )}
            {education.length > 0 && (
              <div className="panel" id="education">
                <h3>Education</h3>
                {education.map((e) => (
                  <article key={e.course} className="job"><b>{e.course}</b><p>{e.school}, {e.dates}</p></article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="projects" className="deep mine">
          <Terrain kind="mine" />
          <div className="wrap">
            <h2>Projects</h2>
            <Projects />
          </div>
        </section>

        <section id="skills" className="deep crystal">
          <Terrain kind="crystal" />
          <div className="wrap">
            <h2>Skills</h2>
            <p className="lead">The bright ones are what I use most.</p>
            <div className="skills">
              {skills.map((g) => (
                <div key={g.group} className="panel">
                  <h3>{g.group}</h3>
                  <ul className="slots">
                    {g.items.map((s) => (
                      <li key={s} className={core.includes(s) ? "core" : undefined}>
                        {s}{core.includes(s) && <span className="sr"> (used most)</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="deep camp">
          <Terrain kind="camp" />
          <div className="wrap contact">
            <div>
              <h2>Let&rsquo;s work together</h2>
              <p className="lead">
                I&rsquo;m open to collaborating on impactful projects and to new opportunities.
                Send a message and I&rsquo;ll get back to you.
              </p>
              <ul className="ways">
                {contacts.map((c) => (
                  <li key={c.label}><a href={c.href} {...outside(c.href)}><span>{c.label}</span>{c.value}</a></li>
                ))}
              </ul>
              <CopyEmail value={email.value} />
              <div className="fire-pit" aria-hidden="true">
                <Sprite name="player" className="sitter" />
                <span className="flames"><Sprite name="fire1" /><Sprite name="fire2" /></span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <section id="games" className="deep arcade">
          <Terrain kind="arcade" />
          <div className="wrap">
            <div className="bonus"><h2>Bonus stage</h2><SoundButton /></div>
            <p className="lead">You made it to the bottom. I built these four games, so stay and play one.</p>
            <div className="row">
              {machines.map((m) => <Cabinet key={m.id} machine={m} paused={away} />)}
            </div>
            <footer>
              <p>&copy; {new Date().getFullYear()} Pranay Shakya</p>
              <a href="#top">Climb back up</a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
