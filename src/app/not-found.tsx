import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap block-space">
      <h1 className="title">Page not found</h1>
      <p className="lead">
        Check the link or{" "}
        <Link href="/" className="textlink">
          return to VoiceHarbor AI
        </Link>
        .
      </p>
    </div>
  );
}
