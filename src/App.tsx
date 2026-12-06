import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { OpeningInvitation } from "./components/OpeningInvitation";
import { AmbientEffects } from "./components/AmbientEffects";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Introduction } from "./components/Introduction";
import { BrideGroom } from "./components/BrideGroom";
import { FamilyInfo } from "./components/FamilyInfo";
import { Countdown } from "./components/Countdown";
import { WeddingLocation } from "./components/WeddingLocation";
import { Gallery } from "./components/Gallery";
import { Guestbook } from "./components/Guestbook";
import { WeddingGift } from "./components/WeddingGift";
import { ThankYou } from "./components/ThankYou";
import { Footer } from "./components/Footer";
import { MusicPlayer, type MusicPlayerHandle } from "./components/MusicPlayer";
import { BackToTop } from "./components/BackToTop";

export default function App() {
  const [opened, setOpened] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("autostart") === "1";
  });
  const [toast, setToast] = useState<string | null>(null);

  const mainWrapperRef = useRef<HTMLDivElement>(null);
  const musicPlayerRef = useRef<MusicPlayerHandle | null>(null);

  const { scrollToSection } = useSmoothScroll(opened);

  useEffect(() => {
    if (mainWrapperRef.current) {
      mainWrapperRef.current.inert = !opened;
    }

    if (typeof document === "undefined") return;

    if (!opened) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    document.body.style.overflow = "";
    return undefined;
  }, [opened]);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FAF7F2] text-[#2A221B]">
      {/* Opening Wedding Envelope Ceremony */}
      <AnimatePresence>
        {!opened && (
          <OpeningInvitation
            onOpenComplete={() => setOpened(true)}
            onStartMusic={() => musicPlayerRef.current?.play()}
          />
        )}
      </AnimatePresence>

      {/* Ambient Petals & Champagne Sparkles */}
      <AmbientEffects />

      {/* Main Wedding Website */}
      <div ref={mainWrapperRef} aria-hidden={!opened}>
        <Navbar onNavigate={scrollToSection} />

        <main>
          <Hero onExplore={() => scrollToSection("introduction")} />
          <Introduction />
          <BrideGroom />
          <FamilyInfo />
          <Countdown />
          {/* <WeddingSchedule /> */}
          <WeddingLocation />
          {/* <LoveStory /> */}
          <Gallery />
          {/* <DressCode /> */}
          {/* <RSVP onToast={showToast} /> */}
          <Guestbook onToast={showToast} />
          <WeddingGift onToast={showToast} />
          <ThankYou />
        </main>

        <Footer />
      </div>

      {/*
        MusicPlayer must stay mounted even while hidden.
        This lets OpeningInvitation start music from the original click event.
      */}
      {/* Music Player luôn được mount để giữ nhạc liên tục */}
      <MusicPlayer ref={musicPlayerRef} visible={opened} />

      {/* Back To Top chỉ xuất hiện sau khi mở thiệp */}
      {opened && <BackToTop onClick={() => scrollToSection("hero")} />}

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#DFC59B] bg-[#2A221B] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] shadow-xl"
          >
            <Check className="h-4 w-4 text-[#DFC59B]" />
            <span className="whitespace-nowrap">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
