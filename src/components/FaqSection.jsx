import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TextReveal from './TextReveal.jsx';
import { EditButton } from './AdminControls.jsx';

export default function FaqSection({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="story-section faq-section" aria-labelledby="faq-heading">
      <TextReveal className="wide-header">
        <h2 id="faq-heading" className="section-title gradient-text">
          FAQ
        </h2>
        <div className="admin-edit-row">
          <EditButton target={{ type: 'faq' }} label="Modifica FAQ" />
        </div>
      </TextReveal>

      <div className="faq-list">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;

          return (
            <motion.div
              key={item.question}
              className={`glass-card faq-item ${isOpen ? 'faq-item--open' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
              >
                <span className="faq-question">{item.question}</span>
                <motion.span
                  className="faq-icon"
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    className="faq-answer-wrap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="faq-answer">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
