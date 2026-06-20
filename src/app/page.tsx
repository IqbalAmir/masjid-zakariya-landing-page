"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Apple, ArrowRight, ArrowUpRight, Check, Mail, Menu, Play, X } from "lucide-react";

const nav = [["Features", "#features"], ["Screens", "#screens"], ["Why It Works", "#benefits"], ["Process", "#process"]];
const productCards = [
  { n: "01", tag: "Prayer", title: "The answer people need, immediately.", text: "Start times, jama'ah times, tomorrow's schedule, and Jumu'ah are clear the moment the app opens.", pills: ["Today at a glance", "Light and dark"], images: ["/images/prayer-times-light.png", "/images/prayer-times-dark.png"], tone: "dark" },
  { n: "02", tag: "Communication", title: "One dependable place for every update.", text: "News and notifications keep changes, events, and important notices visible long after a group chat moves on.", pills: ["Timely alerts", "Manageable updates"], images: ["/images/notifications.png", "/images/masjid-updates.png"], tone: "light" },
  { n: "03", tag: "Giving", title: "Support is always within reach.", text: "Donation options remain easy to access without making the wider experience feel transactional.", pills: ["Simple choices", "Trusted journey"], images: ["/images/donation.png"], tone: "teal" },
  { n: "04", tag: "Explore the app", title: "Useful long after the next prayer.", text: "Swipe through the tools, updates, and everyday screens that give people practical reasons to return throughout the day.", pills: [], images: ["/images/monthly-timetable.png", "/images/qibla-compass.png", "/images/tasbeeh-counter.png", "/images/notifications.png", "/images/duas-collection.png"], tone: "light" },
];
const featureGroups = [
  ["01", "Prayer, made clear", "The information people check most often is always immediate and readable.", ["Daily start and jama'ah times", "Monthly timetable", "Jumu'ah information", "Light and dark mode"]],
  ["02", "A direct community channel", "Important messages reach people without relying on social media algorithms.", ["Push notifications", "News and event feed", "Admin-friendly updates", "Simple navigation for all ages"]],
  ["03", "Support and daily tools", "Useful features make the app valuable beyond the next prayer time.", ["Donations", "Dua collection", "Qibla compass", "Tasbeeh counter"]],
];
const benefits = [
  ["One dependable source of truth", "Prayer times, announcements, events, and donation details stay together and easy to find."],
  ["Less repetitive admin", "Routine questions are answered in the app, giving committees more time for the work that matters."],
  ["A direct relationship with the community", "Reach people without depending entirely on group chats, social media, or printed notices."],
  ["A better way to support the masjid", "Donation options are available at the right moment, without making the experience feel transactional."],
];
const steps = [
  ["Discovery", "We understand your mosque, madrasah, charity, timetable structure, donation needs, and communication workflow."],
  ["Design", "We create a clean, branded app interface that feels simple, modern, and easy for your community to use."],
  ["Build", "The app is developed for iOS and Android with the core features your organisation needs."],
  ["Launch & Support", "We help prepare the app for release and support improvements after launch."],
];
const audiences = [
  ["Mosques", "Prayer times, jama'ah updates, announcements, donations, and community tools."],
  ["Madrasahs", "Share updates, events, reminders, notices, and educational content."],
  ["Islamic Charities", "Improve communication, increase donation access, and build trust."],
  ["Community Centres", "Keep members informed with news, events, reminders, and useful resources."],
];
const options = ["Prayer Times","Jama'ah Timetable","Monthly Timetable","News / Announcements","Events","Donations","Push Notifications","Duas","Qibla Compass","Tasbeeh Counter","Admin Dashboard","Other"];
const contactEmail = "icebyteapp@proton.me";

function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const deviceSrc = src.replace("/images/", "/images/phones/");
  return <Image src={deviceSrc} alt={alt} width={1032} height={2157} className={`phone ${className}`} />;
}

function Heading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className={`heading ${light ? "light" : ""}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [mailReady, setMailReady] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const distance = currentScrollY - lastScrollY.current;

      setScrolled(currentScrollY > 24);

      if (currentScrollY <= 24) {
        setHeaderHidden(false);
      } else if (distance > 8) {
        setHeaderHidden(true);
      } else if (distance < -8) {
        setHeaderHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sendMail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const org = String(data.get("orgName") || "");
    const body = [`Name: ${data.get("fullName")}`, `Organisation: ${org}`, `Organisation type: ${data.get("orgType")}`, `Email: ${data.get("email")}`, `Phone: ${data.get("phone") || "Not provided"}`, `Features: ${selected.join(", ") || "None selected"}`, "", "Message:", String(data.get("message") || "No message provided")].join("\n");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`App enquiry from ${org}`)}&body=${encodeURIComponent(body)}`;
    setMailReady(true);
  };

  return <>
    <header className={`site-header ${scrolled || open ? "raised" : ""} ${headerHidden && !open ? "header-hidden" : ""}`}>
      <nav>
        <a href="#" className="brand"><Image src="/images/icebyte-logo.webp" alt="Icebyte" width={80} height={80}/><span><b>Icebyte</b><small>Digital experiences for communities</small></span></a>
        <div className="desktop-nav">{nav.map(([label,href]) => <a key={href} href={href}>{label}</a>)}<a className="button small" href="#request">Request Your App</a></div>
        <button className="menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
      </nav>
      {open && <div className="mobile-nav">{nav.map(([label,href],i) => <a key={href} href={href} onClick={() => setOpen(false)}><span>0{i+1} &nbsp; {label}</span><ArrowUpRight/></a>)}<a className="button" href="#request" onClick={() => setOpen(false)}>Request Your App <ArrowUpRight/></a></div>}
    </header>

    <main>
      <section className="hero dark">
        <div className="hero-copy"><p className="eyebrow">Digital experiences for Islamic communities</p><h1>One app for the moments that matter.</h1><p className="lead">Prayer times, community updates, donations, and daily Islamic tools, designed into one clear experience your community can rely on.</p><div className="actions"><a className="button" href="#request">Discuss Your App <ArrowRight/></a><a className="text-link" href="#screens">See the product <ArrowRight/></a></div><div className="proof">{["Custom branded","iOS and Android","Simple to manage"].map(x=><span key={x}><Check/> {x}</span>)}</div></div>
        <div className="hero-phone"><Phone src="/images/prayer-times-dark.png" alt="Masjid app prayer timetable"/></div>
      </section>

      <section className="section"><Heading eyebrow="The Opportunity" title="Your community already lives on their phone. Meet them there." text="Replace scattered messages, printed timetables, and missed announcements with one trusted digital home."/><div className="three-grid">{[["Scattered Communication","Announcements often get lost across WhatsApp groups, posters, and social media."],["Prayer Times Need Clarity","People want quick access to today's start times, jama'ah times, and monthly timetables."],["Donations Should Be Simple","Supporters are more likely to give when donations are easy, trusted, and always accessible."]].map((x,i)=><article className="soft-card" key={x[0]}><b>0{i+1}</b><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>

      <section id="screens" className="showcase dark"><Heading eyebrow="A day with your community" title="Designed around the rhythm of community life." text="From the first prayer check to the last community update, every screen earns its place by making a real moment simpler." light/><div className="screen-stage"><Phone src="/images/notifications.png" alt="Notification preferences" className="left"/><Phone src="/images/prayer-times-dark.png" alt="Prayer timetable" className="centre"/><Phone src="/images/donation.png" alt="Donation options" className="right"/></div><div className="moments">{[["Before salah","Check the next prayer"],["During the day","Receive an important update"],["When it matters","Support the masjid"]].map(x=><div key={x[0]}><b>{x[0]}</b><small>{x[1]}</small></div>)}</div></section>

      <section className="product-system section"><Heading eyebrow="A focused product system" title="Everything has a purpose. Nothing gets in the way." text="Four everyday jobs brought together in one familiar experience, so people can find what matters without learning how the app works."/><div className="purpose-nav">{productCards.map(x=><div key={x.n}><b>{x.n}</b><span><strong>{x.tag}</strong><small>{x.title}</small></span></div>)}</div><div className="product-list">{productCards.map((card,i)=><article className={`product-card ${card.tone} ${i===3?"gallery-card":""}`} key={card.n}><div className="product-copy"><p className="eyebrow">{card.n} &nbsp; {card.tag}</p><h3>{card.title}</h3><p>{card.text}</p><div className="tags">{card.pills.map(p=><span key={p}>{p}</span>)}</div>{i===3&&<p className="swipe-hint">Swipe to explore each screen <ArrowRight/></p>}</div>{i===3?<div className="screen-carousel" aria-label="Swipe through app screens">{card.images.map((img,j)=><figure key={img}><Phone src={img} alt={["Monthly timetable","Qibla compass","Tasbeeh counter","Dua collection","Push notifications"][j]}/><figcaption><b>{String(j+1).padStart(2,"0")}</b>{["Monthly timetable","Qibla compass","Tasbeeh counter","Dua collection","Push notifications"][j]}</figcaption></figure>)}</div>:<div className="product-art">{card.images.map((img,j)=><Phone src={img} alt={card.tag} key={img} className={`art-${j}`}/>)}</div>}</article>)}</div></section>

      <section id="case-study" className="case-study dark section"><div><p className="eyebrow">Case Study</p><h2>Masjid Zakariya App</h2><p className="lead">Masjid Zakariya needed a modern way to bring prayer times, jama&apos;ah updates, community notices, donations, duas, Qibla direction, and tasbeeh tools into one simple mobile experience. The result is a polished iOS and Android app designed for everyday use by the local community.</p><div className="store-box"><b>A live app created for Masjid Zakariya</b><div><a href="https://apps.apple.com/gb/app/masjid-zakariya/id6758809769" target="_blank"><Apple/><span><small>View on the</small>App Store</span><ArrowUpRight/></a><a href="https://play.google.com/store/apps/details?id=com.ai7.MasjidApp&hl=en" target="_blank"><Play/><span><small>View on</small>Google Play</span><ArrowUpRight/></a></div></div><div className="stats">{[["9+","9+ Core Screens"],["2","Light & Dark Mode"],["✓","Prayer + Jama'ah Timetable"],["✓","Donation Ready"],["✓","Community News Feed"]].map(x=><span key={x[1]}><b>{x[0]}</b><small>{x[1]}</small></span>)}</div><a className="button ghost" href="#request">Build Something Similar <ArrowRight/></a></div><div className="case-phone"><Phone src="/images/prayer-times-light.png" alt="Masjid Zakariya App in light mode"/></div></section>

      <section id="features" className="section"><Heading eyebrow="What it includes" title="Built around three jobs your community needs done well." text="No feature padding. Every part of the app has a clear purpose for the community or the people running it."/><div className="three-grid">{featureGroups.map(group=><article className="feature-card" key={String(group[0])}><b>{String(group[0])}</b><h3>{String(group[1])}</h3><p>{String(group[2])}</p><ul>{(group[3] as string[]).map(y=><li key={y}>{y}<Check/></li>)}</ul></article>)}</div></section>
      <section id="benefits" className="section benefits"><Heading eyebrow="What changes" title="Better service, not just better software." text="The value is not having an app. It is making everyday communication and access noticeably easier for everyone."/><div className="benefit-list">{benefits.map((x,i)=><article key={x[0]}><b>0{i+1}</b><span><h3>{x[0]}</h3><p>{x[1]}</p></span><ArrowUpRight/></article>)}</div></section>
      <section id="process" className="section process"><Heading eyebrow="How It Works" title="From idea to app launch" text="A clear, guided process designed for organisations that need support, not technical confusion."/><div className="four-grid">{steps.map((x,i)=><article key={x[0]}><b>0{i+1}</b><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>
      <section className="section audience"><Heading eyebrow="Who This Is For" title="Perfect for Islamic organisations ready to modernise"/><div className="four-grid">{audiences.map(x=><article key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></section>
      <section className="final-cta dark"><h2>Ready to build an app for your community?</h2><p>Whether you run a mosque, madrasah, charity, or Islamic organisation, a dedicated mobile app can help you communicate better, serve your community, and make important information available every day.</p><div className="actions"><a className="button" href="#request">Request Your App <ArrowRight/></a><a className="text-link" href="#process">See How It Works</a></div></section>

      <section id="request" className="section request"><Heading eyebrow="Get Started" title="Tell us about your app idea" text="Share your requirements and we'll help you understand what's possible for your organisation."/>
        {mailReady ? <div className="success"><Mail/><h3>Your email is ready to send.</h3><p>Your email app should now be open with your enquiry ready to send.</p><button onClick={()=>setMailReady(false)}>Return to the form</button></div> :
        <form onSubmit={sendMail}><div className="form-grid"><Field name="fullName" label="Full Name *"/><Field name="orgName" label="Organisation Name *"/><Field name="email" label="Email Address *" type="email"/><Field name="phone" label="Phone Number"/></div><label>Organisation Type *<select name="orgType" required defaultValue=""><option value="" disabled>Select your organisation type</option>{["Mosque","Madrasah","Charity","Community Centre","Other"].map(x=><option key={x}>{x}</option>)}</select></label><label>What features are you interested in?</label><div className="feature-options">{options.map(x=><button type="button" className={selected.includes(x)?"chosen":""} onClick={()=>setSelected(s=>s.includes(x)?s.filter(y=>y!==x):[...s,x])} key={x}>{x}</button>)}</div><label>Message<textarea name="message" rows={5} placeholder="Tell us what you want your app to do..."/></label><button className="button submit" type="submit"><Mail/> Open Email App</button><small>Opens your email app with the enquiry addressed to {contactEmail}.</small></form>}
      </section>
    </main>
    <footer><div><div className="brand"><Image src="/images/icebyte-logo.webp" alt="Icebyte" width={80} height={80}/><b>Icebyte</b></div><p>Modern mobile app experiences for mosques, madrasahs, charities, and Islamic community organisations.</p></div><div><h4>Quick Links</h4>{nav.slice(0,3).map(x=><a href={x[1]} key={x[1]}>{x[0]}</a>)}</div><div><h4>Start a Conversation</h4><a href="#request">Tell us what your community needs</a></div></footer>
  </>;
}

function Field({name,label,type="text"}:{name:string;label:string;type?:string}) { return <label>{label}<input name={name} type={type} required={label.includes("*")} /></label>; }
