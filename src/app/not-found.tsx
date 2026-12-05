import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingBlock: "clamp(3rem, 10vw, 8rem)", maxWidth: "40rem", marginInline: "auto" }}>
      <h1 style={{ fontSize: "var(--step-3)" }}>This page does not exist</h1>
      <p style={{ marginTop: "1rem" }}>
        The link may be out of date. Go to the <Link href="/">home page</Link> or the{" "}
        <Link href="/#publications">list of publications</Link>.
      </p>
    </div>
  );
}
