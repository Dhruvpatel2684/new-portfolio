import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

export const revealVariants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: EASE },
  },
};

/**
 * Scroll-triggered reveal. Replaces the IntersectionObserver + CSS classes
 * from the prototype with Framer Motion's whileInView.
 */
export function Reveal({ children, as = 'div', delay = 0, className = '', ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** Stagger container — children using `revealVariants` cascade in. */
export function RevealGroup({ children, className = '', stagger = 0.08, ...rest }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ show: { transition: { staggerChildren: stagger } } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
