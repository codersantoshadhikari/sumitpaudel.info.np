import Image from "next/image";
import {
  aboutTags,
  experience,
  interests,
  marqueeItems,
  quickFacts,
  roles,
  site,
  stats,
  ventureTags,
  visionCards,
} from "@/lib/data";
import Card from "./Card";
import Socials from "./Socials";
import Counter from "./Counter";
import Typewriter from "./Typewriter";
import { ArrowRight } from "./icons";

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__inner">
        <div className="hero__avatar">
          <Image
            src={site.avatar}
            alt={`${site.name} portrait`}
            width={132}
            height={132}
            priority
          />
        </div>

        <span className="pill">
          <span className="pill__dot" />
          {site.availability}
        </span>

        <h1 className="hero__title">
          <span className="grad-text">{site.name}</span>
        </h1>

        <p className="hero__roles">
          I&apos;m a <Typewriter words={roles} />
          <span className="caret" aria-hidden="true" />
        </p>

        <p className="hero__lead">
          Software Engineer, entrepreneur, digital marketing enthusiast and passionate
          traveller — building meaningful digital experiences and exploring the world
          beyond familiar boundaries.
        </p>

        <div className="hero__actions">
          <a href="#about" className="btn btn--primary">
            Explore My Journey
            <ArrowRight />
          </a>
          <a href="#contact" className="btn btn--ghost">
            Let&apos;s Connect
          </a>
        </div>

        <Socials className="hero__socials" />

        <div className="hero__meta">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <Counter value={s.value} suffix={s.suffix} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a className="scroll-hint" href="#about" aria-label="Scroll to about section">
        <span />
      </a>
    </section>
  );
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((g) => (
          <div className="marquee__group" key={g}>
            {marqueeItems.map((item) => (
              <span className="marquee__item" key={item}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="section" id="about" data-reveal-group>
      <span className="eyebrow" data-reveal>
        About Me
      </span>
      <h2 className="section__title" data-reveal>
        Technology, business &amp; <span className="accent">meaningful impact</span>
      </h2>

      <div className="about__grid">
        <div className="about__text" data-reveal>
          <p>
            I&apos;m <strong>Aayush Paudel</strong> — widely known by this name, while my legal
            name is <strong>Sumit Paudel</strong>. I&apos;m a Software Engineer, entrepreneur,
            digital marketing enthusiast and passionate traveller currently based in{" "}
            <strong>Portugal</strong>.
          </p>
          <p>
            I&apos;m a graduate of <strong>ISMT College</strong>, where I completed my
            Bachelor&apos;s degree in Information Technology, specializing in Computer Software
            Engineering. My academic journey helped me build a strong foundation in software
            development, programming, computer systems and technology.
          </p>
          <p>
            I&apos;m passionate about technology, innovation, business development, digital
            solutions, and exploring opportunities that create meaningful impact.
          </p>

          <div className="tags" style={{ marginTop: 28 }}>
            {aboutTags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <aside className="facts" data-reveal>
          <figure className="facts__photo">
            <Image
              src={site.photo}
              alt={`${site.name} at his desk`}
              width={900}
              height={981}
              sizes="(max-width: 1024px) 100vw, 420px"
            />
          </figure>
          <h4>Quick Facts</h4>
          {quickFacts.map((f) => (
            <div className="facts__row" key={f.label}>
              <span>{f.label}</span>
              <b>{f.value}</b>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="section" id="education" data-reveal-group>
      <span className="eyebrow" data-reveal>
        Education
      </span>
      <h2 className="section__title" data-reveal>
        Academic <span className="accent">foundation</span>
      </h2>

      <div className="grid-2">
        <Card icon="🎓" title="Bachelor's Degree in Information Technology" tag="ISMT College">
          Specialization:{" "}
          <strong style={{ color: "var(--text)" }}>Computer Software Engineering</strong>. My
          education provided me with a foundation in programming, software development,
          computer systems and problem-solving. It also strengthened my interest in technology
          and inspired me to explore the constantly evolving digital world.
        </Card>

        <Card icon="💡" title="Continuous Learning" tag="Always Growing">
          I believe in continuous learning and personal development. Beyond formal education, I
          keep exploring new technologies, digital strategies, business models and market
          trends to stay ahead in an ever-changing landscape.
        </Card>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience" data-reveal-group>
      <span className="eyebrow" data-reveal>
        Professional Journey
      </span>
      <h2 className="section__title" data-reveal>
        Experience across <span className="accent">multiple industries</span>
      </h2>
      <p className="section__lead" data-reveal>
        My professional journey has allowed me to gain experience across multiple industries,
        helping me develop both technical and business-oriented skills.
      </p>

      <div className="timeline">
        {experience.map((item) => (
          <div className="timeline__item" data-reveal key={item.title}>
            <h3>
              {item.title} {item.badge && <span className="badge">{item.badge}</span>}
            </h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Venture() {
  return (
    <section className="section" id="venture" data-reveal-group>
      <span className="eyebrow" data-reveal>
        Entrepreneurship
      </span>

      <div className="venture" data-reveal>
        <div className="venture__inner">
          <h3>
            Founder &amp; Director — <span className="grad-text">Digital Boosting Nepal</span>
          </h3>
          <p>
            Digital Boosting Nepal is an initiative driven by my passion for digital marketing,
            online growth, branding and helping businesses strengthen their digital presence.
          </p>
          <p>
            Entrepreneurship allows me to combine creativity, technology, business ideas and
            strategic thinking to explore new possibilities in the digital world. I enjoy
            exploring innovative ideas, identifying opportunities, and developing strategies that
            help businesses grow and establish their identities in an increasingly digital world.
          </p>

          <div className="tags">
            {ventureTags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Interests() {
  return (
    <section className="section" id="interests" data-reveal-group>
      <span className="eyebrow" data-reveal>
        Interests &amp; Passion
      </span>
      <h2 className="section__title" data-reveal>
        Beyond the <span className="accent">professional</span>
      </h2>

      <div className="grid-3">
        {interests.map((c) => (
          <Card key={c.title} icon={c.icon} title={c.title}>
            {c.text}
          </Card>
        ))}
      </div>
    </section>
  );
}

export function Vision() {
  return (
    <section className="section section--tight" id="vision" data-reveal-group>
      <div className="quote" data-reveal>
        <p>Dream Big. Explore More. Learn Every Day. Build Something Meaningful.</p>
        <small>My Philosophy</small>
      </div>

      <div className="grid-2">
        {visionCards.map((c) => (
          <Card key={c.title} icon={c.icon} title={c.title}>
            {c.text}
          </Card>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section" id="contact" data-reveal-group>
      <div className="contact" data-reveal>
        <span className="eyebrow" style={{ justifyContent: "center" }}>
          Get In Touch
        </span>
        <h2>
          Let&apos;s build something <span className="accent">meaningful</span> together
        </h2>
        <p>
          Thank you for visiting my website. Feel free to explore my journey, learn more about
          my work, and connect with me. I&apos;m always happy to connect with like-minded people
          from around the world.
        </p>

        <div className="contact__actions">
          <a href={`mailto:${site.email}`} className="btn btn--primary">
            Say Hello
            <ArrowRight />
          </a>
          <a href="#venture" className="btn btn--ghost">
            Digital Boosting Nepal
          </a>
        </div>

        <Socials className="contact__socials" />
      </div>
    </section>
  );
}
