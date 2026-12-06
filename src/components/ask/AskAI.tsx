"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { pickQuestions, respond, type Reply } from "@/lib/corpus";
import { setAsk, useAskOpen } from "@/lib/askStore";
import { Icon } from "../Icon";
import { LatticeLoader, ThoughtLine } from "../ui/typed";
import styles from "./Ask.module.css";

type Turn = {
  id: number;
  q: string;
  steps: string[];
  reply: Reply | null;
  shown: number | null; // words revealed, null = all
  offline?: boolean; // answered by local search because the AI service did not respond
};

const intro =
  "Answers come only from the content of this site. Your question is sent to an AI service (Groq) with the relevant passages to write the answer; if that is unavailable, the site searches locally instead. It answers from the written record and does not give opinions.";

export function AskAI() {
  const open = useAskOpen();
  const panel = useRef<HTMLElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [value, setValue] = useState("");
  const id = useRef(0);
  const aborter = useRef<AbortController | null>(null);

  const [rot, setRot] = useState(0);
  const [hold, setHold] = useState(false);
  const shownSuggestions = pickQuestions([], 4, rot * 4);

  // Empty state: swap in a fresh set of questions every few seconds (paused while pointing at them).
  useEffect(() => {
    if (!open || turns.length > 0 || hold) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const h = window.setInterval(() => setRot((r) => r + 1), 5000);
    return () => window.clearInterval(h);
  }, [open, turns.length, hold]);

  const busy = turns.some((t) => !t.reply);

  useEffect(() => {
    const pending = timers.current;
    const onOpen = () => setAsk(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAsk(true);
      }
      if (e.key === "Escape" && panel.current?.contains(document.activeElement)) setAsk(false);
    };
    window.addEventListener("ask:open", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("ask:open", onOpen);
      window.removeEventListener("keydown", onKey);
      pending.forEach(window.clearTimeout);
      aborter.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => input.current?.focus(), 60);
  }, [open]);

  // Reveal the answer word by word unless reduced motion is preferred.
  useEffect(() => {
    const t = turns.at(-1);
    if (!t?.reply || t.shown === null) return;
    const total = t.reply.text.split(/\s+/).length;
    if (t.shown >= total) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTurns((all) => all.map((x) => (x.id === t.id ? { ...x, shown: null } : x)));
      return;
    }
    const h = window.setTimeout(
      () => setTurns((all) => all.map((x) => (x.id === t.id ? { ...x, shown: (x.shown ?? 0) + 2 } : x))),
      26,
    );
    return () => window.clearTimeout(h);
  }, [turns]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [turns]);

  const ask = useCallback(
    (q: string) => {
      const text = q.trim().slice(0, 500);
      if (!text || busy) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const local = respond(text, turns.map((t) => t.q));
      const turn: Turn = { id: ++id.current, q: text, steps: ["Reading the question"], reply: null, shown: reduce ? null : 0 };
      const history = turns
        .filter((t) => t.reply)
        .flatMap((t) => [
          { role: "user", content: t.q },
          { role: "assistant", content: t.reply!.text },
        ]);
      setTurns((t) => [...t, turn]);
      setValue("");
      const update = (patch: Partial<Turn>) => setTurns((all) => all.map((x) => (x.id === turn.id ? { ...x, ...patch } : x)));
      const push = (step: string) =>
        setTurns((all) => all.map((x) => (x.id === turn.id ? { ...x, steps: [...x.steps, step] } : x)));
      const top = local.hits[0]?.doc;
      const ctl = new AbortController();
      aborter.current = ctl;
      timers.current.push(
        window.setTimeout(() => push("Searching the site"), 350),
        window.setTimeout(() => push(top ? `Reading ${top.short ?? top.title}` : "Checking for a match"), 700),
      );
      (async () => {
        let acc = "";
        try {
          const slow = window.setTimeout(() => ctl.abort("slow"), 9000);
          const res = await fetch("/api/ask", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ messages: [...history, { role: "user", content: text }] }),
            signal: ctl.signal,
          });
          window.clearTimeout(slow);
          if (!res.ok || !res.body) throw new Error(String(res.status));
          const rd = res.body.getReader();
          const dec = new TextDecoder();
          for (;;) {
            const { done, value: v } = await rd.read();
            if (done) break;
            acc += dec.decode(v, { stream: true });
            // Show the answer as it arrives.
            update({ reply: { ...local, text: acc.trim() || "…" }, shown: null });
          }
          if (!acc.trim()) throw new Error("empty");
          update({ reply: { ...local, text: acc.trim() }, shown: null });
        } catch {
          if (ctl.signal.aborted && ctl.signal.reason !== "slow") return;
          // No key, rate limit or network trouble: answer from the page content locally.
          update({ reply: local, shown: reduce ? null : 0, offline: true });
        }
      })();
    },
    [busy, turns],
  );

  return (
    <aside
      ref={panel}
      className={styles.panel}
      data-open={open || undefined}
      aria-label="Ask about Advaith"
      aria-hidden={!open}
      inert={!open}
    >
      <header className={styles.head}>
        <button type="button" className={styles.iconBtn} onClick={() => setAsk(false)} aria-label="Close assistant">
          <Icon name="close" />
        </button>
        <h2 className={styles.title}>Ask about Advaith</h2>
        {turns.length > 0 && (
          <button type="button" className={styles.iconBtn} onClick={() => setTurns([])} aria-label="Start over" disabled={busy}>
            <Icon name="roll" />
          </button>
        )}
      </header>

      <div ref={log} className={styles.log} role="log" aria-live="polite">
        {turns.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.hello}>
              Hey, I’m a search assistant for this site.
              <br />
              Ask about the work, how it was done, or anything on the page.
            </p>
            <p className={styles.note}>{intro}</p>
            <ul
              className={styles.suggest}
              aria-label="Suggested questions"
              onMouseEnter={() => setHold(true)}
              onMouseLeave={() => setHold(false)}
              onFocus={() => setHold(true)}
              onBlur={() => setHold(false)}
            >
              {shownSuggestions.map((s) => (
                <li key={s} className={styles.swap}>
                  <button type="button" className={styles.follow} onClick={() => ask(s)}>
                    <span aria-hidden>↳</span> {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          turns.map((t) => {
            const working = !t.reply;
            const words = t.reply?.text.split(/\s+/) ?? [];
            const partial = t.reply && t.shown !== null && t.shown < words.length;
            const top = t.reply?.hits[0]?.doc;
            return (
              <div key={t.id} className={styles.turn}>
                <p className={styles.user}>{t.q}</p>
                <div className={styles.think}>
                  <ThoughtLine
                    working={working}
                    steps={t.steps}
                    label="Searching the site…"
                    doneLabel="Searched the site in"
                    fontSize={13}
                    collapseOnSettle
                    glyph={
                      <LatticeLoader
                        label=""
                        doneLabel=""
                        errorLabel=""
                        showTimer={false}
                        status={working ? "working" : "done"}
                        cellSize={4}
                        gap={1.5}
                        fontSize={1}
                        doneColor="var(--accent)"
                      />
                    }
                  />
                </div>
                {t.reply && (
                  <div className={styles.answer}>
                    <p className={styles.text}>{partial ? words.slice(0, t.shown ?? 0).join(" ") : t.reply.text}</p>
                    {!partial && (
                      <div className={styles.after}>
                        {t.offline && (
                          <p className={styles.offline}>
                            The AI service did not respond, so this answer was composed directly from the content of this site.
                          </p>
                        )}
                        {top && (
                          <Link href={top.href} className={styles.card} onClick={() => window.innerWidth < 1024 && setAsk(false)}>
                            {top.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img className={styles.thumb} src={top.image} alt="" loading="lazy" />
                            ) : (
                              <span className={styles.thumbPlain}>{top.kind}</span>
                            )}
                            <span className={styles.cardBody}>
                              <span className={styles.cardTitle}>{top.short ?? top.title}</span>
                              <span className={styles.cardText}>{top.blurb ?? top.text.slice(0, 110)}</span>
                            </span>
                            <Icon name="arrowUp" size={14} />
                          </Link>
                        )}
                        {t.reply.hits.length > 1 && (
                          <ul className={styles.sources}>
                            {t.reply.hits.slice(1).map((h) => (
                              <li key={h.doc.id}>
                                <Link href={h.doc.href} className={styles.source} onClick={() => window.innerWidth < 1024 && setAsk(false)}>
                                  <span className={styles.kind}>{h.doc.kind}</span> {h.doc.short ?? h.doc.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                        <p className={styles.keep}>Keep exploring</p>
                        <ul className={styles.suggest}>
                          {t.reply.followups.map((f) => (
                            <li key={f}>
                              <button type="button" className={styles.follow} onClick={() => ask(f)} disabled={busy}>
                                <span aria-hidden>↳</span> {f}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault();
          ask(value);
        }}
      >
        <textarea
          ref={input}
          className={styles.input}
          value={value}
          rows={2}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              ask(value);
            }
          }}
          placeholder="Ask about the work…"
          aria-label="Your question"
        />
        <button type="submit" className={styles.send} aria-label="Send" disabled={!value.trim() || busy}>
          <Icon name="arrowUp" />
        </button>
      </form>
    </aside>
  );
}
