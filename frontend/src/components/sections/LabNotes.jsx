import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LAB_NOTES } from "../../lib/content";

export default function LabNotes() {
  return (
    <section
      id="lab-notes"
      className="relative bg-[#0a0a12] pt-10 pb-24 md:pt-12 md:pb-32 scroll-mt-44"
      aria-labelledby="lab-notes-heading"
      data-testid="lab-notes-section"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <div className="eyebrow mb-4">Research &amp; insights</div>
          <h2 id="lab-notes-heading" className="display-xl">Lab notes</h2>
        </div>
        {LAB_NOTES.map((note) => (
          <motion.div
            key={note.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to={`/lab-notes/${note.slug}`}
              className="card-strip grid md:grid-cols-2 group"
              style={{ "--strip": note.strip }}
              data-testid={`lab-note-${note.slug}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={note.bannerImg}
                  alt="Products representing six FMCG categories"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060A]/60 to-transparent" />
              </div>
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="eyebrow mb-5 !text-white/50">{note.subtitle}</div>
                <h3 className="font-display text-3xl lg:text-5xl leading-[1.05] mb-8">
                  {note.cardTitle}
                </h3>
                <span className="text-sm uppercase tracking-[0.2em] text-white/60 group-hover:text-white transition">
                  Read the post
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
