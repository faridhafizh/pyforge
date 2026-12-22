import { useId, useState, type ReactElement } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { TOPICS } from "../topics";
import { fadeUpVariants, springPlayful, staggerContainerVariants } from "../../shared/motion";

export default function Materials(): ReactElement {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const idPrefix = useId();

  const heightTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 260, damping: 32, mass: 0.9 };

  return (
    <m.div variants={staggerContainerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
      {TOPICS.map((topic, index) => {
        const isOpen = openIndex === index;
        const panelId = `${idPrefix}-panel-${index}`;
        return (
          <m.div
            key={topic.name}
            className="topic-card"
            variants={fadeUpVariants}
            whileHover={{ y: -2 }}
            transition={springPlayful}
          >
            <button
              type="button"
              className="topic-header"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span>{topic.name}</span>
              <m.span
                className="topic-chevron"
                aria-hidden="true"
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={springPlayful}
              >
                ❯
              </m.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  className="topic-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={heightTransition}
                >
                  <m.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ ...springPlayful, delay: 0.08 }}
                  >
                    {topic.text}
                  </m.p>
                  <m.pre
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ ...springPlayful, delay: 0.16 }}
                  >
                    {topic.code}
                  </m.pre>
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        );
      })}
    </m.div>
  );
}
