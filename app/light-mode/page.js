import Link from "next/link";
import "./light-mode.css";

export default function LightModePage() {
  return (
    <div>
      <h1>Light Mode Page</h1>
      <Link href="/">
        <button>Back Home</button>
      </Link>
    </div>
  );
}
