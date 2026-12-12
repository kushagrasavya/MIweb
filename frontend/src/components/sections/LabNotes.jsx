import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./LabNotes.css";
import { LAB_NOTES } from "../../lib/content";

const categories = [
  { name: "FMCG", image: "/images/fmcg/hero.webp", alt: "Personal and home care products", description: "Explore research across everyday products and care categories.", color: "#d8f58b" },
  { name: "Pharma", image: "/images/pharma-research.svg", alt: "Illustration of laboratory vials, a capsule and molecular bonds", description: "Explore pharmaceutical research and innovation.", color: "#65cde2" },
];
const filters = [
  ["all", "All research"], ["oral-care", "Oral care"],
  ["skin-body-care", "Skin & body care"], ["hair-care", "Hair care"],
  ["home-care", "Home care"], ["odor-control", "Odor control"], ["deodorant", "Deodorant"],
];

function ResearchCard({ note }) {
  return (
    <Link to={`/lab-notes/${note.slug}`} className="card-strip flex flex-col h-full group" style={{ "--strip": note.strip }} data-testid={`lab-note-${note.slug}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={note.bannerImg} alt={note.cardTitle} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060A]/60 to-transparent" />
      </div>
      <div className="p-7 pl-10 flex flex-col flex-1">
        <div className="eyebrow mb-5 !text-white/50">{note.subtitle}</div>
        <h3 className="font-display text-2xl md:text-3xl leading-[1.05] mb-6">{note.slug === "emerging-scalp-care-technologies" ? note.cardTitle.split(/(scalp-care)/i).map((part, index) => /^scalp-care$/i.test(part) ? <span key={index} style={{ color: "#FFD43B" }}>{part}</span> : part) : note.cardTitle}</h3>
        <span className="mt-auto text-sm uppercase tracking-[0.2em] text-white/60 group-hover:text-white transition">Read the post</span>
      </div>
    </Link>
  );
}

export default function LabNotes({ category }) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterButton = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("topic") || "all";
  const active = filters.some(([id]) => id === requested) ? requested : "all";
  const topicOrder = filters.slice(1).map(([id]) => id);
  const rank = note => note.topics?.length === topicOrder.length ? topicOrder.length : Math.min(...(note.topics || []).map(topic => topicOrder.indexOf(topic)).filter(index => index >= 0), topicOrder.length);
  const notes = LAB_NOTES.filter(note => (note.categories || [note.category]).includes(category) && (category !== "FMCG" || active === "all" || note.topics?.includes(active)))
    .sort((a, b) => category !== "FMCG" ? 0 : (active === "all" ? rank(a) - rank(b) : (a.topics?.length || 0) - (b.topics?.length || 0)) || a.cardTitle.localeCompare(b.cardTitle));

  useEffect(() => {
    setFiltersOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    const previous = document.title;
    document.title = `${category ? `${category} | ` : ""}Lab notes | Minnerva Innov`;
    return () => { document.title = previous; };
  }, [category]);

  return (
    <section id="lab-notes" className="relative bg-[#0a0a12] pt-48 pb-24 md:pt-56 md:pb-32 min-h-screen" aria-labelledby="lab-notes-heading" data-testid="lab-notes-section">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {category && (
          <Link to="/lab-notes" className="inline-flex items-center justify-center w-12 h-12 mb-6 rounded-full transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime" aria-label="Back to Lab notes" title="Back to Lab notes" data-testid="lab-notes-back">
            <img src="/images/left-arrow.png" alt="" className="w-8 h-8 object-contain invert" />
          </Link>
        )}
        <h1 id="lab-notes-heading" className={category ? "display-xl mb-12" : "sr-only"}>{category || "Lab notes"}</h1>
        {!category ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8" data-testid="lab-category-grid">
            {categories.map(item => (
              <Link key={item.name} to={`/lab-notes/${item.name.toLowerCase()}`} className="card-strip block group" style={{ "--strip": item.color }} data-testid={`lab-category-${item.name.toLowerCase()}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060A] via-transparent to-transparent" />
                  <h2 className="absolute bottom-6 left-8 md:left-10 font-display text-5xl md:text-6xl">{item.name}</h2>
                </div>
                <div className="p-8 md:px-10">
                  <p className="text-white/65 text-lg mb-6">{item.description}</p>
                  <span className="text-sm uppercase tracking-[0.2em] text-white/80 group-hover:text-white">Explore {item.name}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <>
            {category === "FMCG" && (
              <div className={`lab-filter ${filtersOpen ? "lab-filter--open" : ""}`} onKeyDown={event => { if (event.key === "Escape") { setFiltersOpen(false); filterButton.current?.focus(); } }}>
                <button ref={filterButton} type="button" className="lab-filter-toggle" aria-expanded={filtersOpen} aria-controls="fmcg-filters" onClick={() => setFiltersOpen(open => !open)}>
                  <span className="lab-filter-icon" aria-hidden="true">
                    <svg className="lab-filter-sliders" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10" />
                      <circle cx="9" cy="6" r="2" /><circle cx="15" cy="12" r="2" /><circle cx="9" cy="18" r="2" />
                    </svg>
                    <svg className="lab-filter-arrow" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 5 7 7-7 7" /></svg>
                  </span>
                  <span className="lab-filter-title">Filters</span>
                  {active !== "all" && <span className="lab-filter-badge" aria-label="One category selected">1</span>}
                </button>
                <div id="fmcg-filters" className="lab-filter-options" aria-hidden={!filtersOpen}>
                  <div className="lab-filter-options-clip">
                    <div className="lab-filter-choices" role="group" aria-label="Filter FMCG research">
                      {filters.map(([id, label]) => (
                        <button key={id} type="button" tabIndex={filtersOpen ? 0 : -1} aria-pressed={active === id} onClick={() => { setSearchParams(id === "all" ? {} : { topic: id }); setFiltersOpen(false); filterButton.current?.focus(); }} className="lab-filter-choice">{label}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div className="flex justify-end mb-6">
              <span className="text-sm text-white/50" role="status">{notes.length} {notes.length === 1 ? "post" : "posts"}</span>
            </div>
            {notes.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{notes.map(note => <ResearchCard key={note.slug} note={note} />)}</div>
            ) : (
              <p className="text-white/60 text-lg py-8">{category === "Pharma" ? "Pharma research will appear here as it is published." : "No research posts in this category yet."}</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
