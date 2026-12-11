"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import NavBar from "./NavBar";
import Footer from "./Footer";
import MobileNav from "./MobileNav";

const SearchModal = dynamic(() => import("./SearchModal"), { ssr: false });
const ChatWidget = dynamic(() => import("./ChatWidget"), { ssr: false });
const DonarFloat = dynamic(() => import("./DonarFloat"), { ssr: false });
const HummingbirdCursor = dynamic(() => import("./HummingbirdCursor"), { ssr: false });

/** Chrome público. En /admin* se oculta para no chocar con el panel fijo. */
export default function PublicChrome({ slot }: { slot: "top" | "bottom" }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  if (slot === "top") return <NavBar />;
  return (
    <>
      <Footer />
      <MobileNav />
      <SearchModal />
      <ChatWidget />
      <DonarFloat />
      <HummingbirdCursor />
    </>
  );
}
