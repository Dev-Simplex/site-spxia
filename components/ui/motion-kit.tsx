"use client"

/** Revelação ao entrar na tela: fade + 16px, uma vez só. Também usado em components/legal. */
export const reveal = (delay = 0) =>
  ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  }) as const
