export const motionTimings = {
  quick: 0.35,
  standard: 0.8,
  ceremonial: 1.35,
  opening: 1.65,
  stagger: 0.11
} as const;

export const eases = {
  silk: [0.22, 1, 0.36, 1],
  hush: [0.16, 1, 0.3, 1],
  formal: [0.65, 0, 0.35, 1]
} as const;

export const revealVariants = {
  hidden: { opacity: 0, y: 34, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: motionTimings.ceremonial, ease: eases.hush }
  }
} as const;
