import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: "clamp(3rem, 10vw, 8rem)", maxWidth: "40rem", marginInline: "auto" }}>
      <h1 style={{ fontSize: "var(--fs-2xl)" }}>This page does not exist</h1>
      <p style={{ marginTop: "1rem" }}>
        The link may be out of date. Go to the <Link className="link" href="/">home page</Link> or the{" "}
        <Link className="link" href="/#publications">list of publications</Link>.
      </p>
    </div>
  );
}
