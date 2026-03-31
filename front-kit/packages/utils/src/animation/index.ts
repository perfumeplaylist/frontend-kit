/**
 * Animation Module
 * Wrapper around framer-motion for animations
 */

import type { Variants, Transition } from 'framer-motion'

// Re-export framer-motion
export {
  motion,
  AnimatePresence,
  useAnimation,
  useMotionValue,
  useTransform,
  useSpring,
  useScroll,
  useInView,
  LazyMotion,
  domAnimation,
  m,
} from 'framer-motion'

export type { Variants, Transition, MotionProps, Target } from 'framer-motion'

/**
 * Common animation variants
 */
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
}

export const slideInFromRightVariants: Variants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 100 },
}

export const slideInFromLeftVariants: Variants = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
}

/**
 * Common transition presets
 */
export const springTransition: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
}

export const easeTransition: Transition = {
  duration: 0.3,
  ease: 'easeInOut',
}
