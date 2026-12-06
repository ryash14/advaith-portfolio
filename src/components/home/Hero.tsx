import { profile } from "@/content/profile";
import { Rich } from "../Rich";
import { Spot } from "../ui/Spot";
import { HeroActions } from "./HeroActions";
import { Metrics } from "./Metrics";
import styles from "./Hero.module.css";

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
        <span className={styles.role}>{profile.hero.tagline}</span>
      </h1>

      <p className={styles.line}>
        <Rich>{profile.hero.line}</Rich>
      </p>

      <HeroActions />

      <div className={styles.stage}>
        <Metrics />
        <Spot padding="1.5rem" className={styles.now}>
          <div className={styles.nowRow}>
            <div>
              <p className="label">Currently</p>
              <p className={styles.big}>
                {profile.now.role}, {profile.now.org}
              </p>
            </div>
            <p className={styles.nowPlace}>{profile.now.place}</p>
          </div>
          <p className={styles.sub}>{profile.now.focus}</p>
          <p className={styles.prev}>
            Before this: {profile.previously.role}, {profile.previously.org}.
          </p>
        </Spot>
      </div>
    </section>
  );
}
