// dark-mode/page.js
"use client";

import Link from "next/link";
import "./dark-mode.css";

export default function DarkModePage() {
  return (
    <div className="dark-container">
      <h1>Dark Mode Page</h1>
      <Link href="/">
        <button>Back Home</button>
      </Link>
    </div>
  );
}
