import { techStack } from "@/content/tech-stack";
import { TechBadge } from "./tech-badge";
import styles from "./tech-grid.module.css";

export function TechGrid() {
  return <><div className={styles.groups}>{techStack.map((group) => {
    const labelId = `tech-grid-${group.id}`;
    return <div className={styles.group} key={group.id}><h3 className={styles.groupLabel} id={labelId}>{group.label}</h3><ul className={styles.list} aria-labelledby={labelId}>{group.items.map((tech) => <li key={tech.name}><TechBadge tech={tech} /></li>)}</ul></div>;
  })}</div><p className={styles.note}>This list reflects the tools used in our own projects and on this website. Product names and logos belong to their owners and do not imply a partnership or endorsement.</p></>;
}
