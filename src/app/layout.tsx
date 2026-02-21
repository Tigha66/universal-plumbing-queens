import type { Metadata } from "next";
export const metadata: Metadata = { title: "Universal Plumbing | Jamaica Queens NY", description: "Call (718) 526-2800" };
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
