import {
  cafe,
  demoDuck,
  futureForward,
  highlights,
  newMoon,
  practices,
  profile,
  reparations,
  roles,
  toolGroups,
  writing,
  type SampleSlot,
} from "./content";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#writing", label: "Writing" },
  { href: "#experience", label: "Experience" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#contact", label: "Contact" },
];

function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path}`;
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function SampleSlotView({ slot }: { slot: SampleSlot }) {
  if (slot.href?.trim()) {
    return (
      <a className="slot slot-ready" href={slot.href} target="_blank" rel="noopener noreferrer">
        <span className="slot-kicker">Sample</span>
        <strong>{slot.ask}</strong>
        <span className="slot-action">
          Open link
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </a>
    );
  }

  return (
    <div className="slot">
      <span className="slot-kicker">Add link / sample</span>
      <strong>{slot.ask}</strong>
      <p>{slot.detail}</p>
    </div>
  );
}

function LicenseNote({ name, note }: { name: string; note: string }) {
  return (
    <p className="license" data-license="our-underground-library">
      <strong>{name}.</strong> <span>{note}</span>
    </p>
  );
}

function SectionHeading({
  index,
  title,
  lede,
  id,
}: {
  index: string;
  title: string;
  lede: string;
  id: string;
}) {
  return (
    <header className="section-heading">
      <span className="section-num">{index}</span>
      <div>
        <h2 id={id}>{title}</h2>
        <p>{lede}</p>
      </div>
    </header>
  );
}

export default function App() {
  const currentRoles = roles.filter((role) => role.current);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="site-header" id="top">
        <div className="wrap header-inner">
          <a className="brand" href="#top">
            <span className="monogram" aria-hidden="true">
              NB
            </span>
            <span>Noël Bentley</span>
          </a>
          <nav aria-label="Page">
            <ul className="nav">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="content">
        <section className="hero" aria-labelledby="intro-title">
          <div className="wrap">
            <p className="eyebrow">
              <span>01</span> Introduction
            </p>
            <h1 id="intro-title">
              <span>Noël</span>
              <span>Bentley</span>
            </h1>
            <div className="hero-grid">
              <div>
                <p className="positioning">
                  {profile.positioning}
                  <span className="where"> · {profile.location}</span>
                </p>
                <p className="bio">
                  Promoted twice at DePaul University’s Career Center, she now leads Future
                  Forward, a first-year career program rebuilt for 3,000 incoming students.
                  She co-hosts Café con Soul, a Chicago morning music podcast, partners with
                  community organizations across the city, and has bylined work in{" "}
                  <a href="#writing">Fourteen East</a>.
                </p>
                <div className="cta-row">
                  <a className="button button-primary" href="#work">
                    View featured work
                  </a>
                  <a className="button button-secondary" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </div>
                <p className="credential">
                  <strong>{profile.education.degree}</strong>
                  <span>
                    {profile.education.school}, {profile.education.place} · {profile.education.date}
                  </span>
                </p>
              </div>
              <aside className="now" aria-label="Current roles">
                <p className="now-kicker">Current roles</p>
                <ul>
                  {currentRoles.map((role) => (
                    <li key={role.id}>
                      <p className="now-title">{role.title}</p>
                      <p className="now-org">{role.org}</p>
                      <p className="now-dates">{role.dates}</p>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section className="highlights" aria-labelledby="impact-title">
          <div className="wrap">
            <h2 id="impact-title">Selected impact</h2>
            <ul className="stats">
              {highlights.map((item) => (
                <li key={item.label}>
                  <p className="stat-value">{item.value}</p>
                  <p className="stat-label">{item.label}</p>
                  <p className="stat-source">{item.source}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <SectionHeading
              index="02"
              id="work-title"
              title="Featured work"
              lede="A first-year career program, a live music podcast, community media, and a content internship. Dashed slots are the samples still needed."
            />

            <article className="feature">
              <div className="feature-top">
                <div>
                  <p className="work-org">{cafe.org}</p>
                  <h3>{cafe.title}</h3>
                  <p className="work-meta">{cafe.meta}</p>
                  <p>{cafe.summary}</p>
                </div>
                <div className="feature-links">
                  <p className="link-label">Watch and follow</p>
                  <div className="link-row">
                    <ExternalLink href={cafe.youtube}>Café con Soul on YouTube</ExternalLink>
                    <ExternalLink href={cafe.instagram}>Instagram {cafe.instagramHandle}</ExternalLink>
                  </div>
                </div>
              </div>

              <p className="episodes-label">Four episodes on YouTube</p>
              <ul className="episodes">
                {cafe.episodes.map((episode) => (
                  <li key={episode.id} className="episode">
                    <a href={episode.href} target="_blank" rel="noopener noreferrer">
                      <img src={asset(episode.image)} alt="" />
                      <span className="ep-label">{episode.label}</span>
                      <span className="ep-title">{episode.title}</span>
                      {"live" in episode && episode.live ? (
                        <span className="ep-live">{episode.live}</span>
                      ) : null}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="caption">Title cards published on the Café con Soul YouTube channel.</p>

              <div className="music-video">
                <p className="link-label">Artist music video</p>
                <h4>{newMoon.title}</h4>
                <p className="work-meta">{newMoon.meta}</p>
                <ul className="stills">
                  {newMoon.stills.map((still) => (
                    <li key={still.src}>
                      <img src={asset(still.src)} alt={still.alt} width={240} height={320} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="slots">
                {cafe.samples.map((slot) => (
                  <SampleSlotView key={slot.id} slot={slot} />
                ))}
              </div>
            </article>

            <article className="work-card band">
              <div>
                <p className="work-org">{futureForward.org}</p>
                <h3>{futureForward.title}</h3>
                <p className="work-meta">{futureForward.meta}</p>
              </div>
              <div>
                <p>{futureForward.summary}</p>
                <div className="slots two">
                  {futureForward.samples.map((slot) => (
                    <SampleSlotView key={slot.id} slot={slot} />
                  ))}
                </div>
                <div className="event-clips">
                  <p className="link-label">{futureForward.eventClips.label}</p>
                  <ul className="clip-grid">
                    {futureForward.eventClips.clips.map((clip) => (
                      <li key={clip.src}>
                        <figure>
                          <video
                            controls
                            muted
                            playsInline
                            preload="metadata"
                            poster={asset(clip.poster)}
                            width={720}
                            height={1280}
                            aria-label={clip.label}
                          >
                            <source src={asset(clip.src)} type="video/mp4" />
                          </video>
                          <figcaption>{clip.caption}</figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            <article className="work-card reparations-card">
              <p className="work-org">{reparations.org}</p>
              <h3>{reparations.title}</h3>
              <p className="work-meta">{reparations.meta}</p>
              <p>{reparations.summary}</p>
              <LicenseNote name={reparations.licensedWork.name} note={reparations.licensedWork.note} />
              <figure className="teaser">
                <figcaption>
                  <span className="link-label">{reparations.teaser.kicker}</span>
                  <strong>{reparations.teaser.title}</strong>
                  <span>{reparations.teaser.note}</span>
                </figcaption>
                <video
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  poster={asset(reparations.teaser.poster)}
                >
                  <source src={asset(reparations.teaser.video)} type="video/mp4" />
                </video>
              </figure>
              <p className="link-label">Organization</p>
              <div className="link-row">
                {reparations.links.map((link) => (
                  <ExternalLink key={link.href} href={link.href}>
                    {link.label}
                  </ExternalLink>
                ))}
              </div>
              <figure className="screening-photos">
                <ul className="photo-strip">
                  {reparations.screeningPhotos.photos.map((photo) => (
                    <li key={photo.src}>
                      <img src={asset(photo.src)} alt={photo.alt} width={320} height={240} loading="lazy" />
                    </li>
                  ))}
                </ul>
                <figcaption>{reparations.screeningPhotos.caption}</figcaption>
              </figure>
            </article>

            <article className="work-card band">
              <div>
                <p className="work-org">{demoDuck.org}</p>
                <h3>{demoDuck.title}</h3>
                <p className="work-meta">{demoDuck.meta}</p>
              </div>
              <div>
                <p>{demoDuck.summary}</p>
                <div className="slots two">
                  {demoDuck.samples.map((slot) => (
                    <SampleSlotView key={slot.id} slot={slot} />
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="writing" aria-labelledby="writing-title">
          <div className="wrap">
            <SectionHeading
              index="03"
              id="writing-title"
              title="Writing & journalism"
              lede="Bylined work from DePaul. The Fourteen East articles are hers. In the Loop is a team newsletter; she is a named writer on that issue and the columnist for “Hey, Check This Out!”"
            />
            <div className="writing-grid">
              {writing.map((piece) => (
                <article key={piece.id} className="writing-card">
                  <p className="work-org">
                    {piece.outlet}
                    <span className="dot"> · </span>
                    {piece.date}
                  </p>
                  <h3>{piece.title}</h3>
                  <p className="credit">{piece.credit}</p>
                  <ExternalLink href={piece.href}>{piece.action}</ExternalLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="wrap">
            <SectionHeading
              index="04"
              id="experience-title"
              title="Experience"
              lede="DePaul, Reparations Media, and n2b productions are current. The Demo Duck internship ran from January to April 2024."
            />
            <ol className="timeline">
              {roles.map((role) => (
                <li key={role.id} className="role">
                  <p className="role-dates">{role.dates}</p>
                  <h3>{role.title}</h3>
                  <p className="role-org">{role.org}</p>
                  {role.note ? <p className="promotion">{role.note}</p> : null}
                  <ul>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <div className="education">
              <p className="link-label">Education</p>
              <p className="degree">{profile.education.degree}</p>
              <p>
                {profile.education.school}, {profile.education.place} · {profile.education.date}
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="capabilities" aria-labelledby="capabilities-title">
          <div className="wrap">
            <SectionHeading
              index="05"
              id="capabilities-title"
              title="Capabilities & tools"
              lede="The through-line is building a program, a show, or a partnership, then carrying it through production and distribution."
            />
            <div className="practice-grid">
              {practices.map((practice) => (
                <article key={practice.title} className="practice">
                  <h3>{practice.title}</h3>
                  <ul>
                    {practice.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="tools">
              <h3>Tools</h3>
              <div className="tool-groups">
                {toolGroups.map((group) => (
                  <div key={group.label}>
                    <p className="tool-label">{group.label}</p>
                    <ul className="tool-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <SectionHeading
              index="06"
              id="contact-title"
              title="Contact"
              lede="Email is the direct way to reach Noël about roles, collaborations, and this work."
            />
            <div className="contact-panel">
              <div>
                <a className="contact-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <p className="contact-place">{profile.location}</p>
              </div>
              <div className="contact-linkedin">
                <p className="link-label">LinkedIn</p>
                <ExternalLink href={profile.linkedIn}>{profile.linkedInLabel}</ExternalLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>
            <strong>Noël Bentley</strong> · {profile.location}
          </p>
          <p>Sample slots stay open until a public link is ready to drop in.</p>
        </div>
      </footer>
    </>
  );
}
