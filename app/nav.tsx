"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { regions } from "./data/regions";

export default function Nav() {
  if (["/", "/book"].includes(usePathname())) return null;
  return (
    <nav>
      <Link href="/">Home</Link>
      {regions.map((g) => <Link key={g.slug} href={`/${g.slug}`}>{g.name}</Link>)}
    </nav>
  );
}
