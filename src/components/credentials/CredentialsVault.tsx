"use client";

import { useId, useRef, useState } from "react";
import { categoryLabel, credentials, credentialTabs } from "@/content/credentials";
import { profile } from "@/content/profile";
import type { Credential } from "@/content/types";
import { formatDate } from "@/lib/format";
import { Icon } from "../Icon";
import { FolderBox } from "../ui/FolderBox";
import { Segment } from "../ui/Segment";
import { SectionHead } from "../SectionHead";
import { PreviewDialog } from "./PreviewDialog";
import styles from "./Credentials.module.css";

type TabId = (typeof credentialTabs)[number]["id"];

const LIMIT = 8;
const experienceDocs = credentials.filter((c) => c.category === "experience" && c.file);
export const thumbOf = (file: string) =>
  `/credentials/${file.split("/").pop()!.replace(/\.pdf$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.webp`;

const openable = Math.floor(credentials.filter((c) => c.file).length / 5) * 5;
const count = (id: TabId) => (id === "all" ? credentials.length : credentials.filter((c) => c.category === id).length);

export function CredentialsVault({ num }: { num: string }) {
  const [tab, setTab] = useState<TabId>("all");
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<Credential | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const uid = useId();

  const pick = (id: TabId) => {
    setTab(id);
    setAll(false);
  };
  const shown = tab === "all" ? credentials : credentials.filter((c) => c.category === tab);

  const visible = all ? shown : shown.slice(0, LIMIT);

  return (
    <section id="credentials" className="page section" aria-labelledby="credentials-title">
      <div className={styles.intro}>
        <SectionHead
          num={num}
          id="credentials-title"
          title="Credentials"
          intro={`${openable}+ certificates and experience letters can be opened here, and more are available on request. Letters of recommendation are confidential and sent to admissions on request.`}
        />
        <div className={styles.folder}>
          <FolderBox
            label="Experience"
            docs={experienceDocs.map((c) => ({ key: c.id, src: thumbOf(c.file!), alt: c.title }))}
            onPick={(i) => setOpen(experienceDocs[i])}
          />
          <p className={styles.folderHint}>Open the folder to browse the experience letters.</p>
        </div>
      </div>

      <div className={styles.tabs}>
        <Segment
          label="Credential categories"
          items={credentialTabs.map((t) => ({ value: t.id, label: `${t.label} ${count(t.id)}` }))}
          value={tab}
          onChange={(v) => pick(v as TabId)}
        />
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-label="Credentials">
        <ul className={styles.grid}>
          {visible.map((c) => {
            const body = (
              <>
                {c.file ? (
                  <span className={styles.thumb}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumbOf(c.file)} alt="" loading="lazy" />
                  </span>
                ) : (
                  <span className={styles.lockPlate}>
                    <span>
                      <Icon name="lock" size={20} />
                    </span>
                  </span>
                )}
                <span className={styles.body}>
                  <span className={styles.title}>{c.title}</span>
                  <span className={styles.badges}>
                    <span className="badge" data-tone={c.category === "letter" ? "warn" : undefined}>
                      {categoryLabel[c.category]}
                    </span>
                    {c.issuer && <span className="badge">{c.issuer}</span>}
                    {c.date && <span className="meta">{formatDate(c.date)}</span>}
                  </span>
                  <span className={styles.action}>{c.file ? "Preview document" : "Confidential · available on request"}</span>
                </span>
              </>
            );
            return (
              <li key={c.id}>
                {c.file ? (
                  <button
                    type="button"
                    className={styles.card}
                    onClick={(e) => {
                      trigger.current = e.currentTarget;
                      setOpen(c);
                    }}
                    aria-label={`Preview ${c.title}`}
                  >
                    {body}
                  </button>
                ) : (
                  <a
                    className={styles.card}
                    href={`mailto:${profile.email}?subject=${encodeURIComponent("Request: " + c.title)}`}
                    aria-label={`Request ${c.title} by email`}
                  >
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        {shown.length > LIMIT && (
          <div className={styles.more}>
            <button type="button" className="btn" onClick={() => setAll((v) => !v)} aria-expanded={all}>
              {all ? "Show fewer" : `Show all ${shown.length}`}
            </button>
          </div>
        )}
      </div>

      <PreviewDialog
        item={open}
        onClose={() => {
          setOpen(null);
          trigger.current?.focus();
        }}
      />
    </section>
  );
}
