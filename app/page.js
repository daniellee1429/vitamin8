"use client";

import Link from "next/link";
import clsx from "clsx";
import "./globals.css";

export default function Home() {
  const containerClass = clsx("container");

  return (
    <div className={containerClass}>
      <h1>Home Page</h1>

      <Link href="/dark-mode">
        <button>Dark Mode</button>
      </Link>

      <Link href="/light-mode">
        <button>Light Mode</button>
      </Link>
    </div>
  );
}
