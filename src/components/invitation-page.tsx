// Invitation page with per‑guest name on the cover
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { useSearch } from "@tanstack/react-router";
import { BookOpenText, CalendarDays, Clock3, Flower2, MapPin, Phone } from "lucide-react";
import jagannathArtwork from "@/assets/divya-yatra/jagannath-artwork.jpg.asset.jpeg";
import { DestinationExplorer } from "@/components/destination-explorer";
import { InvitationCover } from "@/components/invitation-cover";
import { Button } from "@/components/ui/button";
import {
  AksharHeader,
  DetailList,
  OrnamentalDivider,
  PageSection,
  SiteFrame,
} from "@/components/site-chrome";
import { accommodation } from "@/data/accommodation";

import { contactGroups, instructions, yajmanContact } from "@/data/instructions";
import { katha, kathaSchedule, type KathaDay } from "@/data/katha";
import { sevaGroups } from "@/data/seva";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { resolveInviteeName } from "@/lib/invitee";
import { cssVars } from "@/lib/utils";
import { chiefYajmans, distinguishedYajmans, type YajmanProfile } from "@/data/guests";
const journeyNote = "जयपुर से आरंभ, जयपुर में समापन";

/** Top‑level page component */
export function InvitationPage() {
  const [opened, setOpened] = useState(false);
  const search = useSearch({ strict: false }) as Record<string, unknown>;
  const guestName = resolveInviteeName(search);

  if (!opened) {
    return (
      <InvitationCover
        guestName={guestName}
        onOpened={() => {
          window.scrollTo(0, 0);
          setOpened(true);
        }}
      />
    );
  }

  return (
    <SiteFrame>
      <InvitationContent />
    </SiteFrame>
  );
}

/** Small button component used throughout the page */
function AnchorButton({
  href,
  variant = "default",
  children,
}: {
  href: string;                 // e.g. "#katha", "#darshan", "#travel"
  variant?: "default" | "outline";
  children: ReactNode;
}) {
  // Smooth-scroll to the section instead of letting the router treat "#id" as navigation.
  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    document.getElementById(href.replace(/^#/, ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Button
      asChild
      className="press h-auto min-h-12 w-full whitespace-normal py-2"
      variant={variant}
    >
      <a href={href} onClick={handleClick}>
        {children}
      </a>
    </Button>
  );
}
/** Main content after the cover is opened */
function InvitationContent() {
  useScrollReveal();
  useEffect(() => {
    document.getElementById("invite")?.focus({ preventScroll: true });
  }, []);


  return (
    <>
      <InviteSection />
      <KathaSection />
      <PageSection id="darshan" eyebrow="दर्शन" title="तीर्थ स्थलों के दर्शन" revealBody={false}>
        <DestinationExplorer />
      </PageSection>
      <TravelSection />
      <PageSection id="chief-yajmans" eyebrow="यजमान" title="मुख्य यजमान">
        <YajmanList yajmans={chiefYajmans} variant="chief" />
      </PageSection>
      <PageSection id="distinguished-yajmans" eyebrow="यजमान" title="विशिष्ट यजमान">
        <YajmanList yajmans={distinguishedYajmans} variant="regular" />
      </PageSection>
      <SevaSection />
      <InformationSection />
    </>
  );
}


// Rising gold specks behind the header (fixed values so server and client render the same).
const DUST = [
  { x: 8, s: 3, t: 13, w: 0 }, { x: 21, s: 4, t: 17, w: 5 }, { x: 35, s: 3, t: 12, w: 9 },
  { x: 52, s: 5, t: 19, w: 2 }, { x: 67, s: 3, t: 14, w: 7 }, { x: 80, s: 4, t: 16, w: 11 },
  { x: 92, s: 3, t: 12, w: 4 },
] as const;

const stagger = (ms: number) => cssVars({ "--d": `${ms}ms` });
const splitDate = (value: string) => {
  const [day = "", ...rest] = value.split(" ");
  return { day, month: rest.join(" ") };
};

function DateBlock({ label, value }: { label: string; value: string }) {
  const { day, month } = splitDate(value);
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-display text-[2.6rem] leading-[1.15] text-primary">{day}</p>
      <p className="text-sm text-foreground">{month}</p>
    </div>
  );
}

/** Opening header: emblem, title, haloed Jagannath arch and a date plaque, revealed in sequence. */
function InviteSection() {
  return (
    <section id="invite" tabIndex={-1} className="band-top page-enter hero relative isolate overflow-hidden px-5 pb-10 text-center outline-none sm:px-7">
      <div className="hero-dust" aria-hidden="true">
        {DUST.map((d) => (
          <span key={d.x} style={cssVars({ "--x": `${d.x}%`, "--s": `${d.s}px`, "--t": `${d.t}s`, "--w": `-${d.w}s` })} />
        ))}
      </div>

      <div className="hero-emblem rise" style={stagger(0)}>
        <AksharHeader />
      </div>
      <div className="rise" style={stagger(150)}>
        <OrnamentalDivider />
      </div>
      <h1 className="hero-title sheen-text text-[1.9rem] leading-[1.5] text-primary sm:text-[2.15rem]">{katha.title}</h1>
      <p className="rise mt-2 text-base leading-7 text-foreground" style={stagger(750)}>{katha.location}</p>

      <div className="hero-stage my-8">
        <div className="hero-rays" aria-hidden="true" />
        <div className="hero-frame mx-auto w-full max-w-[17rem]">
          <span className="hero-finial" aria-hidden="true">
            <Flower2 className="size-5" strokeWidth={1.5} />
          </span>
          <div className="arch hero-arch aspect-[5/4] w-full">
            <div className="hero-zoom h-full w-full">
              <img
                src={jagannathArtwork}
                alt="भगवान श्री जगन्नाथ का चित्र"
                className="h-full w-full scale-[1.06] object-cover object-center"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-plaque rise mx-auto max-w-[19rem]" style={stagger(1700)}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <DateBlock label="आरंभ" value={katha.startDate} />
          <Flower2 aria-hidden="true" className="size-5 text-secondary" strokeWidth={1.5} />
          <DateBlock label="समापन" value={katha.endDate} />
        </div>
        <ul className="mt-4 space-y-2 border-t border-secondary/50 pt-3 text-sm text-foreground">
          <li className="flex items-center justify-center gap-2">
            <Clock3 aria-hidden="true" className="size-4 shrink-0 text-primary" />
            {katha.durationDays} दिवसीय यात्रा
          </li>
          <li className="flex items-center justify-center gap-2">
            <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary" />
            {journeyNote}
          </li>
        </ul>
      </div>

      <div className="mt-7" data-reveal="up">
        <h2 className="text-[1.45rem] leading-[1.5] text-foreground">भक्ति, कथा और तीर्थ-दर्शन का पावन संगम</h2>
        <p className="mt-3 text-base leading-8 text-muted-foreground">
          {katha.organizers} के तत्वावधान में आयोजित इस दस दिवसीय यात्रा में श्रीमद् भागवत कथा एवं
          जगन्नाथपुरी और गंगासागर तीर्थ क्षेत्र के दर्शनीय स्थलों का लाभ मिलेगा।
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:mx-auto sm:max-w-md">
        <AnchorButton href="#katha">कथा विवरण</AnchorButton>
        <AnchorButton href="#darshan" variant="outline">तीर्थ स्थलों के दर्शन</AnchorButton>
        <AnchorButton href="#travel" variant="outline">यात्रा व्यवस्था देखें</AnchorButton>
      </div>
    </section>
  );
}

/** Katha schedule section (zig‑zag layout) */
function KathaSection() {
  return (
    <PageSection id="katha" eyebrow="कथा" title="कथा विवरण" revealBody={false}>
      <div data-reveal="up">
        <DetailList
          compact
          items={[
            { label: "कथा", value: katha.title },
            { label: "कथा व्यास", value: `${katha.speaker}, ${katha.speakerAffiliation}` },
            { label: "यात्रा तिथि", value: `${katha.startDate} – ${katha.endDate} (${katha.durationDays} दिवसीय यात्रा)` },
            { label: "कथा आरंभ", value: `${katha.kathaStartDate} (${katha.dailyDurationNote})` },
            { label: "स्थान", value: katha.location },
            { label: "आयोजक", value: katha.organizers },
            { label: "यात्रा मार्ग", value: journeyNote },
          ]}
        />
      </div>

      <div className="mt-7">
        <div className="text-center" data-reveal="up">
          <p className="font-display text-sm tracking-wide text-primary">दैनिक कथा क्रम</p>
          <h3 className="mt-0.5 text-lg leading-[1.5] text-foreground">दिवस-वार श्रीमद् भागवत कथा कार्यक्रम</h3>
          <p className="mt-1 text-sm text-muted-foreground">{katha.dailyDurationNote}</p>
        </div>
        <div className="mt-4 space-y-4">
          {kathaSchedule.map((day, index) => (
            <KathaDayCard key={day.dayNumber} day={day} imageLeft={index % 2 === 0} />
          ))}
        </div>
      </div>
    </PageSection>
  );
}

/** Individual day card used by KathaSection */
function KathaDayCard({ day, imageLeft }: { day: KathaDay; imageLeft: boolean }) {
  return (
    <article className="royal-card katha-day overflow-hidden p-3" data-reveal={imageLeft ? "left" : "right"} aria-label={`${day.dayLabel} — ${day.date}`}>
      {/* Picture sits beside the title (alternating sides) instead of above it, so each card is much shorter. */}
      <div className={`grid items-start gap-3 ${imageLeft ? "grid-cols-[6.5rem_1fr]" : "grid-cols-[1fr_6.5rem]"}`}>
        <div className={`katha-day__media rounded-sm p-1.5 ${imageLeft ? "" : "order-2"}`}>
          {day.illustration ? (
            <img
              src={day.illustration}
              alt={day.illustrationAlt}
              className="w-full object-contain drop-shadow-sm"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex flex-col items-center border border-dashed border-secondary/75 bg-card/70 px-1.5 py-2 text-center">
              <BookOpenText aria-hidden="true" className="size-5 text-primary/80" strokeWidth={1.3} />
              <p className="mt-1 font-display text-xs leading-4 text-primary">{day.illustrationPlaceholder}</p>
              <p className="mt-0.5 text-[0.62rem] leading-3 text-muted-foreground">चित्र उपलब्ध होने पर जोड़ा जाएगा</p>
            </div>
          )}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <span className="inline-flex items-center gap-1 border border-secondary/75 bg-primary/10 px-2 py-0.5 font-display text-xs text-primary">
              <Flower2 aria-hidden="true" className="size-3.5" strokeWidth={1.6} />{day.dayLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays aria-hidden="true" className="size-3.5 text-primary" />{day.date}
            </span>
          </div>
          <h4 className="mt-1.5 font-display text-base leading-snug text-primary">{day.title}</h4>
        </div>
      </div>

      <ul className="mt-2.5 space-y-1 border-t border-border pt-2.5 text-sm leading-6 text-foreground/90">
        {day.points.map((point) => (
          <li key={point} className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="katha-meta-box mt-2.5 grid grid-cols-2 gap-2 border border-secondary/65 bg-background/65 p-2.5">
        <div className="flex items-start gap-1.5">
          <Clock3 aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="text-[0.68rem] tracking-wide text-muted-foreground">कथा का समय</p>
            <p className="text-[0.82rem] font-medium leading-5 text-foreground">{day.timing}</p>
          </div>
        </div>
        <div className="flex items-start gap-1.5">
          <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="text-[0.68rem] tracking-wide text-muted-foreground">कथा का स्थान</p>
            <p className="text-[0.82rem] font-medium leading-5 text-foreground">{day.venue}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

const telHref = (phone: string) => `tel:+91${phone}`;

function PhoneLink({ name, phone }: { name: string; phone: string }) {
  return (
    <a href={telHref(phone)} className="flex min-h-11 items-center justify-between gap-3 text-foreground">
      <span>{name}</span>
      <span className="inline-flex items-center gap-1.5 text-primary">
        <Phone aria-hidden="true" className="size-4" />
        {phone}
      </span>
    </a>
  );
}

/** Route, stay and local transport — rendered with the same DetailList as the Katha section. */
function TravelSection() {
  return (
    <PageSection id="travel" eyebrow="यात्रा" title="यात्रा व्यवस्था">
      <DetailList
        items={[
          { label: "यात्रा मार्ग", value: accommodation.route.join(" → ") },
          { label: "पुरी में ठहराव", value: `${accommodation.puriHotel} — ${accommodation.roomOccupancy}` },
          { label: "कोलकाता में ठहराव", value: accommodation.kolkataStay },
          { label: "यात्रा समिति द्वारा बस व्यवस्था", value: accommodation.committeeTransport.join(", ") },
          { label: "पुरी में परिवहन", value: accommodation.puriTransport },
        ]}
      />
    </PageSection>
  );
}

/** Instructions and tap-to-call contacts. */
function InformationSection() {
  return (
    <PageSection id="info" eyebrow="सूचना" title="आवश्यक निर्देश एवं संपर्क" className="pb-[8.5rem]">
      <ol className="space-y-3 border border-secondary/60 bg-card/70 px-5 py-4 text-sm leading-7 text-foreground">
        {instructions.map((text, i) => (
          <li key={text} className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-secondary/75 bg-primary/10 font-display text-xs text-primary">
              {i + 1}
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <DetailList
          items={[
            { label: "यजमान बनने हेतु संपर्क", value: <PhoneLink {...yajmanContact} /> },
            ...contactGroups.map((group) => ({
              label: group.region,
              value: (
                <div className="divide-y divide-border">
                  {group.contacts.map((c) => (
                    <PhoneLink key={c.phone} {...c} />
                  ))}
                </div>
              ),
            })),
          ]}
        />
      </div>
    </PageSection>
  );
}

/** Portraits only: the surrounding PageSection supplies the heading. Photos are landscape (two people each), so frames are rectangular. */
function YajmanList({ yajmans, variant }: { yajmans: readonly YajmanProfile[]; variant: "chief" | "regular" }) {
  const chief = variant === "chief";
  return (
    <ul className={chief ? "grid grid-cols-1 justify-items-center gap-6" : "grid grid-cols-2 gap-x-3 gap-y-5"}>
      {yajmans.map((y) => (
        <li key={y.name} className={`flex w-full flex-col items-center text-center ${chief ? "max-w-[15rem]" : ""}`}>
          {y.image ? (
            <div className="w-full border-2 border-secondary bg-card p-1 shadow-[0_12px_22px_-14px_oklch(0.33_0.12_25/0.6)] outline outline-1 -outline-offset-[5px] outline-secondary/45">
              <img
                src={y.image}
                alt={y.name}
                className={`w-full object-cover object-[50%_30%] ${chief ? "aspect-[5/4]" : "aspect-[4/3]"}`}
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : null}
          <p className={`mt-2 font-display leading-snug text-primary ${chief ? "text-lg" : "text-sm"}`}>{y.name}</p>
          {y.title ? <p className="text-xs text-muted-foreground">{y.title}</p> : null}
        </li>
      ))}
    </ul>
  );
}

const rupees = (n: number) => `₹${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

/** दान सेवा price list, placed just before the contacts. */
function SevaSection() {
  return (
    <PageSection id="seva" eyebrow="सेवा" title="दान सेवा">
      <div className="space-y-3">
        {sevaGroups.map((group) => (
          <section key={group.name} aria-label={group.name} className="border border-secondary/60 bg-card/70">
            <h3 className="flex items-baseline justify-between gap-3 border-b border-secondary/50 bg-primary/10 px-4 py-2 font-display text-base text-primary last:border-b-0">
              <span>{group.name}</span>
              {group.amount ? <span>{rupees(group.amount)}</span> : null}
            </h3>
            {group.options ? (
              <ul className="divide-y divide-border">
                {group.options.map((option) => (
                  <li key={option.label} className="flex items-baseline justify-between gap-3 px-4 py-2 text-sm text-foreground">
                    <span>{option.label}</span>
                    <span className="font-display text-base text-primary">{rupees(option.amount)}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </PageSection>
  );
}
