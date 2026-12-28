import { contacts } from "../data/contact";
import { games, rooms } from "../data/machines";
import Cabinet from "./Cabinet";
import SoundButton from "./SoundButton";
import Stripes from "./Stripes";

export default function Hall({ away }) {
  return (
    <div className="hall" inert={away}>
      <header className="top">
        <a className="logo" href="#games">Pranay Shakya</a>
        <nav aria-label="Main">
          <a href="#games">Games</a>
          {rooms.map((r) => <a key={r.id} href={`#/${r.id}`}>{r.id === "about" ? "About" : r.label}</a>)}
        </nav>
        <SoundButton />
      </header>

      <main>
        <section className="room teal" id="games">
          <div className="sign">
            <h1>Pranay&rsquo;s Arcade</h1>
            <p>
              I&rsquo;m Pranay Shakya, a software engineer from Kathmandu, Nepal. I build
              full-stack apps with Java, Spring Boot and the MERN stack. Play a round, then
              come and get to know me.
            </p>
            <div className="go">
              <a className="btn" href="#/snake">Play a game</a>
              <a className="btn plain" href="#know-me">Get to know me</a>
            </div>
          </div>
          <div className="floor">
            <Stripes />
            <div className="row">
              {games.map((m) => <Cabinet key={m.id} machine={m} paused={away} />)}
            </div>
          </div>
        </section>

        <section className="room gold flip" id="know-me">
          <div className="sign">
            <h2>Get to know me</h2>
            <p>
              No high score needed. Ask me a few questions, look through the projects
              I&rsquo;ve built, see the tools I use, or leave a message.
            </p>
            <div className="go">
              <a className="btn" href="#/about">Meet Pranay</a>
              <a className="btn plain" href="#/projects">See projects</a>
            </div>
          </div>
          <div className="floor">
            <Stripes colors={["#0d5c5a", "#ffeccb", "#e8452f", "#4a2459"]} />
            <div className="row">
              {rooms.map((m) => <Cabinet key={m.id} machine={m} />)}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} Pranay Shakya</p>
        <ul>
          {contacts.map((c) => (
            <li key={c.label}>
              <a href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
