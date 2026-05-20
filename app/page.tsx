"use client";

import ScrollReset from "./components/scrollReset";
import HeroScroll from "./components/heroScroll";
import Chat from "./components/chat";

export default function Page() {
  return (
    <main>
      <ScrollReset />
      <HeroScroll />
      <Chat />
    </main>
  );
}