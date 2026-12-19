export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function createRevealProps(prefersReducedMotion: boolean | null) {
  return prefersReducedMotion
    ? { initial: false as const }
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.55, ease: CINEMATIC_EASE },
      };
}

export function createPhotoTransitionVariants(prefersReducedMotion: boolean | null) {
  return {
    enter: (direction: number) =>
      prefersReducedMotion
        ? { opacity: 1, x: 0 }
        : { opacity: 0, x: direction * 26, scale: 0.99 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (direction: number) =>
      prefersReducedMotion
        ? { opacity: 0, x: 0 }
        : { opacity: 0, x: direction * -26, scale: 0.99 },
  };
}
