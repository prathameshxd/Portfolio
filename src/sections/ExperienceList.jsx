import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import styles from "./ExperienceList.module.css";

// Add more lines to `highlights` as the work grows; each role expands on its own.
const EXPERIENCE = [
  {
    id: "intelgrader",
    company: "Intelgrader",
    role: "Product Design Intern",
    period: "Sep – Nov 2026",
    detail:
      "Co-designed an end-to-end EdTech teacher and student app on the Google Play Store, teacher analytics dashboards, and core grading workflows.",
    highlights: [
      "Co-designed an end-to-end EdTech app with a fellow Product Designer; the teacher app has 1,000+ downloads on the Google Play Store.",
      "Designed 5–6 analytics screens for teachers (student-level, class-level, and test-level) and 2–3 screens for the connected student app, turning performance data into clear insights.",
      "Designed edge-case and empty-state screens across both apps to cover real classroom scenarios.",
      "Tested the core answer-sheet grading flow, identified usability and functional/UI issues, and coordinated fixes with the on-ground team and product leadership.",
      "Conducted competitive research for the upcoming student app and defined its information architecture and navigation.",
      "Partnered with backend and frontend developers to understand real data structures, shape analytics interfaces around real data, and keep Figma designs feasible and consistent with the shipped product.",
      "Created Play Store listing screenshots and marketing creatives for the teacher and student apps using AI-assisted tools, directing layout, copy, and content to match core workflows.",
    ],
    tags: ["EdTech", "Analytics", "Mobile UX", "IA & Research", "Play Store"],
  },
  {
    id: "yupe",
    company: "YuPe",
    role: "UX/UI Design Intern",
    period: "Aug – Sep 2026",
    detail:
      "Designed Yufi, an AI financial guide, and the Finboard flows behind it, used by 500+ people.",
    highlights: [
      "Designed end-to-end mobile experiences across onboarding, authentication, financial management and AI-powered workflows.",
      "Designed the Yufi AI experience and redesigned Finboard flows for expense, income, savings and transactions.",
      "Lowered cognitive load with simpler flows, clearer interactions and sharper UX writing.",
      "Built reusable Figma components and variants to keep the product consistent as it scaled.",
      "Contributed to a fintech product that reached 500+ downloads after launch.",
    ],
    tags: ["Fintech", "Mobile", "AI", "Components"],
  },
];

export default function ExperienceList() {
  const [open, setOpen] = useState(() => new Set(["intelgrader"]));
  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section className={styles.section} aria-labelledby="experience-heading">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div>
            <span className={styles.eyebrow}>Experience</span>
            <h2 id="experience-heading" className={styles.heading}>
              Where I&apos;ve <em>worked.</em>
            </h2>
          </div>
          <a
            href="/Prathamesh_UXDesign.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resume}
            data-cursor-hover="true"
          >
            Full resume <ArrowUpRight size={14} />
          </a>
        </header>

        <ol className={styles.list}>
          {EXPERIENCE.map((item, i) => {
            const isOpen = open.has(item.id);
            const panelId = `exp-panel-${item.id}`;
            return (
              <motion.li
                key={item.id}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h3 className={styles.rowHeading}>
                  <button
                    type="button"
                    className={styles.row}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    data-cursor-hover="true"
                  >
                    <span className={styles.period}>{item.period}</span>
                    <span className={styles.who}>
                      <span className={styles.company}>{item.company}</span>
                      <span className={styles.role}>{item.role}</span>
                    </span>
                    <span className={styles.detail}>{item.detail}</span>
                    <span className={styles.toggle} aria-hidden="true">
                      <Plus size={16} strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      className={styles.panel}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className={styles.panelInner}>
                        <ul className={styles.highlights}>
                          {item.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                        <div className={styles.tags}>
                          {item.tags.map((tag) => (
                            <span key={tag} className={styles.tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
