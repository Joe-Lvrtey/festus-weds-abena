import {
  CalendarCheck,
  Clock,
  Gift,
  Heart,
  LifeBuoy,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { Countdown } from "@/components/Countdown";
import { Reveal } from "@/components/Reveal";
import { Section, Verse } from "@/components/Section";
import { formatPhone, telHref, wedding } from "@/lib/wedding";

const external = { target: "_blank", rel: "noreferrer" } as const;

const date = new Date(wedding.date);
const fmt = (opts: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-GB", { timeZone: "Africa/Accra", ...opts });

function Hero() {
  const { groom, bride, groomFullName, brideFullName, verses } = wedding;
  return (
    <header className="hero">
      <p className="eyebrow small">Together with their families</p>
      <p className="monogram" aria-hidden="true">
        {groom[0]}
        <span>&amp;</span>
        {bride[0]}
      </p>
      <p className="eyebrow small">
        With joyful hearts we invite you to celebrate the marriage of
      </p>
      <h1 className="names">
        <span>{groom}</span>
        <span className="and">and</span>
        <span>{bride}</span>
      </h1>
      <p className="eyebrow small">
        {groomFullName} &amp; {brideFullName}
      </p>
      {verses.hero && <Verse {...verses.hero} />}
      <div className="date-row">
        <span className="date-side">{fmt({ weekday: "long" })}</span>
        <span className="date-main">
          <small>{fmt({ month: "long" })}</small>
          <strong>{fmt({ day: "numeric" })}</strong>
          <small>{fmt({ year: "numeric" })}</small>
        </span>
        <span className="date-side">
          {wedding.timeLabel ? `At ${wedding.timeLabel}` : wedding.venues[0].name}
        </span>
      </div>
      <Countdown target={wedding.date} />
      <a className="btn" href="#venue">
        View wedding details
      </a>
    </header>
  );
}

function Venues() {
  return (
    <Section id="venue" icon={MapPin} title="Find us">
      <div className="venues">
        {wedding.venues.map((v) => (
          <article key={v.label} className="card venue">
            <p className="tag">{v.label}</p>
            <h3>{v.name}</h3>
            <p className="muted">{v.address}</p>
            {v.gps && (
              <p className="gps">
                <span className="tag">GPS</span> {v.gps}
              </p>
            )}
            {v.time && <p className="muted">{v.time}</p>}
            <div className="btn-row">
              <a className="btn" href={v.mapsUrl} {...external}>
                <Navigation size={15} /> Get directions
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Schedule() {
  return (
    <Section id="schedule" icon={Clock} title="The big day">
      <ol className="timeline">
        {wedding.schedule.map(({ time, title }) => (
          <li key={time + title}>
            <span className="time">{time}</span>
            <span className="dot" aria-hidden="true" />
            <span className="what">{title}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Rsvp() {
  return (
    <Section id="rsvp" icon={CalendarCheck} title="RSVP">
      <p className="lead">
        We would love to celebrate with you. Kindly confirm your attendance.
      </p>
      <div className="btn-row">
        {wedding.rsvpNumbers.map((phone) => (
          <a key={phone} className="btn" href={telHref(phone)}>
            <Phone size={15} /> {formatPhone(phone)}
          </a>
        ))}
      </div>
      {wedding.rsvpDeadline && <p className="muted">{wedding.rsvpDeadline}</p>}
      {wedding.giftsNote && (
        <div className="card gifts">
          <Gift size={20} strokeWidth={1.25} aria-hidden="true" />
          <p className="tag">Gifts</p>
          <p className="muted">{wedding.giftsNote}</p>
        </div>
      )}
    </Section>
  );
}

function Help() {
  const icon = { size: 18, strokeWidth: 1.5 };
  return (
    <Section id="help" icon={LifeBuoy} title="Need help?">
      <ul className="help">
        <li>
          <a href={wedding.venues[0].mapsUrl} {...external}>
            <Navigation {...icon} /> Can&apos;t find the venue? Get directions
          </a>
        </li>
        {wedding.rsvpNumbers.map((phone) => (
          <li key={phone}>
            <a href={telHref(phone)}>
              <Phone {...icon} /> Call {formatPhone(phone)}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function QuickBar() {
  const links = [
    { href: "#venue", icon: Navigation, label: "Venue" },
    ...(wedding.schedule.length
      ? [{ href: "#schedule", icon: Clock, label: "Schedule" }]
      : []),
    { href: "#rsvp", icon: CalendarCheck, label: "RSVP" },
    { href: "#help", icon: LifeBuoy, label: "Help" },
  ];
  return (
    <nav className="quickbar" aria-label="Quick links">
      {links.map(({ href, icon: Icon, label }) => (
        <a key={href} href={href}>
          <Icon size={18} strokeWidth={1.5} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export default function Home() {
  return (
    <>
      <main className="paper">
        <Hero />
        <Venues />
        {wedding.schedule.length > 0 && <Schedule />}
        {wedding.verses.middle && (
          <section className="section reveal">
            <Verse {...wedding.verses.middle} />
          </section>
        )}
        <Rsvp />
        <Help />
        <footer className="footer">
          <Heart size={14} strokeWidth={1.5} aria-hidden="true" />
          <p className="eyebrow small">Your presence will make our day complete</p>
          <p className="script">
            {wedding.groom} &amp; {wedding.bride}
          </p>
        </footer>
      </main>
      <QuickBar />
      <Reveal />
    </>
  );
}
