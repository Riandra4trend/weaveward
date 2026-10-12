import { techLogos, type Tech } from "@/content/tech-stack";
import styles from "./tech-badge.module.css";

/** One hidden symbol per logo, so repeated badges reference a single path. */
export function TechLogoSprite({ items }: { items: Tech[] }) {
  const logos = [...new Set(items.flatMap((item) => item.logo ?? []))];
  return <svg className={styles.sprite} aria-hidden="true"><defs>{logos.map((logo) => <symbol id={`tech-logo-${logo}`} viewBox="0 0 24 24" key={logo}><path d={techLogos[logo]} /></symbol>)}</defs></svg>;
}

/** `sprite` references a TechLogoSprite on the same page instead of inlining the path. */
export function TechBadge({ tech, sprite = false }: { tech: Tech; sprite?: boolean }) {
  return <span className={styles.badge}>{tech.logo ? <svg className={styles.logo} viewBox="0 0 24 24" fill={tech.color ?? "currentColor"} aria-hidden="true">{sprite ? <use href={`#tech-logo-${tech.logo}`} /> : <path d={techLogos[tech.logo]} />}</svg> : <span className={styles.monogram} aria-hidden="true">{tech.monogram}</span>}{tech.name}</span>;
}
