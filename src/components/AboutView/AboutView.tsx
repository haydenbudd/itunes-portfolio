import s from "./AboutView.module.css";
import profileData from "../../data/profile.json";
import type { Profile } from "../../types/profile";

const profile = profileData as Profile;

interface AboutViewProps {
  mode: "about" | "contact";
}

export function AboutView({ mode }: AboutViewProps) {
  const { contact } = profile;

  if (mode === "contact") {
    return (
      <div className={s.wrap}>
        <div className={s.contactCard}>
          <div className={s.avatar} aria-hidden="true">
            HB
          </div>
          <h1 className={s.name}>{profile.name}</h1>
          <div className={s.role}>{profile.role}</div>
          <div className={s.tagline}>
            {profile.tagline} · {profile.location}
          </div>

          <div className={s.contactList}>
            <a className={s.contactRow} href={`mailto:${contact.email}`}>
              <span className={s.contactIcon}>✉</span>
              <span>{contact.email}</span>
            </a>
            <a
              className={s.contactRow}
              href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`}
            >
              <span className={s.contactIcon}>☎</span>
              <span>{contact.phone}</span>
            </a>
            <a
              className={s.contactRow}
              href={`https://${contact.website}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className={s.contactIcon}>◉</span>
              <span>{contact.website}</span>
            </a>
            <a
              className={s.contactRow}
              href={`https://${contact.linkedin}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className={s.contactIcon}>in</span>
              <span>{contact.linkedin}</span>
            </a>
          </div>

          <a className={s.cta} href={`mailto:${contact.email}`}>
            Start a conversation
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={s.wrap}>
      <header className={s.hero}>
        <div className={s.avatar} aria-hidden="true">
          HB
        </div>
        <div className={s.heroBody}>
          <h1 className={s.name}>{profile.name}</h1>
          <div className={s.role}>{profile.role}</div>
          <p className={s.summary}>{profile.summary}</p>
        </div>
      </header>

      <section className={s.statRow}>
        {profile.stats.map((stat) => (
          <div key={stat.label} className={s.stat}>
            <div className={s.statValue}>{stat.value}</div>
            <div className={s.statLabel}>{stat.label}</div>
          </div>
        ))}
      </section>

      <section className={s.section}>
        <h2 className={s.sectionTitle}>Experience</h2>
        <ol className={s.timeline}>
          {profile.experience.map((r) => (
            <li key={`${r.org}-${r.title}`} className={s.role_item}>
              <div className={s.roleHead}>
                <span className={s.roleTitle}>{r.title}</span>
                {r.current && <span className={s.badge}>Now</span>}
              </div>
              <div className={s.roleMeta}>
                {r.org} · {r.span}
              </div>
              <p className={s.roleBlurb}>{r.blurb}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section}>
        <h2 className={s.sectionTitle}>Strengths &amp; Tools</h2>
        <div className={s.skills}>
          {profile.skills.map((skill) => (
            <span key={skill} className={s.skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.sectionTitle}>Education</h2>
        {profile.education.map((e) => (
          <div key={e.title} className={s.eduRow}>
            <strong>{e.title}</strong> — {e.detail}
          </div>
        ))}
      </section>
    </div>
  );
}
