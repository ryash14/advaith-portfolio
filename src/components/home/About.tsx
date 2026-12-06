"use client";

import { facts } from "@/content/facts";
import { education, profile, skills } from "@/content/profile";
import { formatRange } from "@/lib/format";
import { roll, useFacts } from "@/lib/factsStore";
import { Icon } from "../Icon";
import { Rich } from "../Rich";
import { Spot } from "../ui/Spot";
import styles from "./About.module.css";

/** About as a bento: bio, facts roller, education, interests and four skill groups. */
export function About() {
  const { current, seen } = useFacts();

  return (
    <section id="about" className="page section" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">
        About
      </h2>

      <div className={styles.stage}>
        <ul className={styles.bento}>
          <li className={styles.bio}>
            <Spot padding="1.75rem" className={styles.fill}>
              <p className={styles.lede}>
                <Rich>{profile.about[0]}</Rich>
              </p>
              <ul className={styles.interests} aria-label="Research interests">
                {profile.interests.map((x) => (
                  <li key={x} className="chip">
                    {x}
                  </li>
                ))}
              </ul>
            </Spot>
          </li>

          <li className={styles.roll}>
            <Spot padding="1.5rem" className={styles.fill}>
              <div className={styles.rollHead}>
                <span className="label">Fun fact</span>
                <span className={styles.count} role="status">
                  {seen.length} of {facts.length} found
                </span>
              </div>
              <p key={current} className={styles.fact}>
                <Rich>{facts[current]}</Rich>
              </p>
              <button type="button" className={`${styles.rollBtn}`} onClick={roll}>
                <Icon name="roll" /> Roll again
              </button>
            </Spot>
          </li>

          {skills.map((g) => (
            <li key={g.label} className={styles.skill}>
              <Spot padding="1.25rem" className={styles.fill}>
                <h3 className="label">{g.label}</h3>
                <ul className={styles.chips}>
                  {g.items.map((it) => (
                    <li key={it} className="chip">
                      {it}
                    </li>
                  ))}
                </ul>
              </Spot>
            </li>
          ))}

          <li className={styles.edu}>
            <Spot padding="1.5rem" className={styles.fill}>
              <h3 className="label">Education</h3>
              <ol className={styles.eduList}>
                {education.map((e) => (
                  <li key={e.institution}>
                    <p className={styles.eduName}>{e.institution}</p>
                    <p className={styles.eduMeta}>
                      {e.qualification}
                    </p>
                    <p className={styles.eduMeta}>
                      {e.result.replace(/ /g, " ")} · {formatRange(e.period)}
                    </p>
                  </li>
                ))}
              </ol>
            </Spot>
          </li>
        </ul>
      </div>
    </section>
  );
}
