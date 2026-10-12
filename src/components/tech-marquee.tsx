import { techStack } from "@/content/tech-stack";
import { SectionHeading } from "./site-ui";
import { TechBadge, TechLogoSprite } from "./tech-badge";
import styles from "./tech-marquee.module.css";

// Each row repeats its list once (hidden from assistive tech) so the track can
// loop seamlessly; the pause toggle is a CSS-only checkbox.
export function TechMarquee() {
  return <section className={styles.marquee}><TechLogoSprite items={techStack.flatMap((group) => group.items)} /><div className="container"><div className={styles.head}><SectionHeading eyebrow="Our toolbox" title="Tools we trust.\nAcross every layer." description="Languages, frameworks, clouds and AI models used across our projects." /><input className={styles.toggleInput} id="tech-marquee-pause" type="checkbox" /><label className={styles.toggle} htmlFor="tech-marquee-pause"><svg className={styles.pauseIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z" /></svg><svg className={styles.playIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>Pause animation</label></div><div className={styles.rows}>{techStack.map((group) => {
    const labelId = `tech-marquee-${group.id}`;
    const items = group.items.map((tech) => <li className={styles.item} key={tech.name}><TechBadge tech={tech} sprite /></li>);
    return <div className={styles.row} key={group.id}><h3 className={styles.rowLabel} id={labelId}>{group.label}</h3><div className={styles.viewport}><div className={styles.track} style={{ animationDuration: `${Math.round(group.items.length * 3.2)}s` }}><ul className={styles.list} aria-labelledby={labelId}>{items}</ul><ul className={`${styles.list} ${styles.duplicate}`} aria-hidden="true">{items}</ul></div></div></div>;
  })}</div></div></section>;
}
