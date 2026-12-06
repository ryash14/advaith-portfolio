import { education, profile } from "@/content/profile";
import { honours } from "@/content/honours";
import { manuscripts, publications } from "@/content/publications";
import { Rich } from "../Rich";
import { Spot } from "../ui/Spot";
import { HeroActions } from "./HeroActions";
import styles from "./Hero.module.css";

const degree = education[0];
const top = honours[0];

/**
 * Opening: greeting with the name highlighted, one plain sentence, the actions
 * (Surprise me opens its fact in place) and an "at a glance" bento on a stage.
 */
export function Hero() {
  return (
    <section className={`page ${styles.hero}`} aria-labelledby="hero-name">
      <h1 id="hero-name" className={styles.greeting}>
        Hey, I’m <mark className={styles.mark}>Advaith Rangavajjula</mark>.
        <br />
        <span className={styles.role}>
          {profile.now.role} at <strong>{profile.now.org}</strong>, based in {profile.now.place}.
        </span>
      </h1>

      <p className={styles.line}>
        <Rich>
          I work on satellite remote sensing of the atmosphere: hourly surface CO₂, kilometre-scale NO₂, and models
          that run on edge hardware.
        </Rich>
      </p>

      <HeroActions />

      <div className={styles.stage}>
        <ul className={styles.bento} aria-label="At a glance">
          <li className={styles.now}>
            <Spot padding="1.5rem" className={styles.fill}>
              <p className="label">Now</p>
              <p className={styles.big}>{profile.now.org}</p>
              <p className={styles.sub}>{profile.now.role}, {profile.now.place}</p>
              <p className={styles.prev}>
                Before this: {profile.previously.role}, {profile.previously.org}.
              </p>
            </Spot>
          </li>
          <li className={styles.papers}>
            <Spot padding="1.5rem" className={styles.fill}>
              <p className="label">Output</p>
              <p className={styles.big}>
                {publications.length} papers
              </p>
              <p className={styles.sub}>Peer-reviewed, plus {manuscripts.length} manuscripts in progress.</p>
            </Spot>
          </li>
          <li className={styles.edu}>
            <Spot padding="1.5rem" className={styles.fill}>
              <p className="label">Education</p>
              <p className={styles.big}>{degree.result.replace(/ /g, " ")}</p>
              <p className={styles.sub}>B.E. Computer Science, {degree.institution}</p>
            </Spot>
          </li>
          <li className={styles.honour}>
            <Spot padding="1.5rem" className={styles.fill}>
              <p className="label">Recognition</p>
              <p className={styles.mid}>{top.title}</p>
              <p className={styles.sub}>{top.detail}</p>
            </Spot>
          </li>
          <li className={styles.lang}>
            <Spot padding="1.5rem" className={styles.fill}>
              <p className="label">Language</p>
              <p className={styles.big}>
                {profile.english.test} {profile.english.result}
              </p>
              <p className={styles.sub}>{profile.english.detail}</p>
            </Spot>
          </li>
        </ul>
      </div>
    </section>
  );
}
