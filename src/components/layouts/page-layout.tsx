/**
 * Page Layout Wrapper
 */

import React from "react";
import { Navbar } from "./navbar";
import { Footer } from "../sections/footer";
import { ScrollProgressBar } from "@/src/components/ui/scroll-progress";

export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main className="pt-16 min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
