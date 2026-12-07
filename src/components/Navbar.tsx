import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: "schedule", label: "Lịch trình" },
  { id: "location", label: "Địa điểm" },
  // { id: "story", label: "Câu chuyện" },
  { id: "gallery", label: "Album ảnh" },
  { id: "guestbook", label: "Lưu bút" },
  { id: "gift", label: "Mừng cưới" },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 56);

      if (y < 160) {
        setActiveId(null);
        return;
      }

      let found: string | null = null;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom >= 180) {
          found = item.id;
          break;
        }
      }
      setActiveId(found);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setActiveId(id === "hero" ? null : id);
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#E5DAC9] bg-[#FAF7F2]/92 backdrop-blur-md"
          : "bg-gradient-to-b from-[#17120E]/82 via-[#17120E]/45 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-3.5">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("hero");
          }}
          className={`font-display text-lg font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors sm:text-xl ${
            scrolled ? "text-[#2A221B]" : "text-[#FAF7F2]"
          }`}
        >
          Đờ Dư &amp; Kim Thư
        </a>

        {/* Zone 2: Concise single-line nav links in DOM order */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-5 lg:gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  scrolled
                    ? isActive
                      ? "text-[#2A221B]"
                      : "text-[#6C5F53] hover:text-[#2A221B]"
                    : isActive
                      ? "text-[#FAF7F2]"
                      : "text-[#FAF7F2]/80 hover:text-[#FAF7F2]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute right-0 -bottom-0.5 left-0 h-px ${
                      scrolled ? "bg-[#8A6533]" : "bg-[#DFC59B]"
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          {/* <button
            type="button"
            onClick={() => handleLinkClick('rsvp')}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] sm:px-4 sm:py-2 ${
              scrolled
                ? 'bg-[#2A221B] text-[#FAF7F2] hover:bg-[#3D3228]'
                : 'border border-[#FAF7F2]/60 bg-[#FAF7F2]/15 text-[#FAF7F2] backdrop-blur-sm hover:bg-[#FAF7F2] hover:text-[#2A221B]'
            }`}
          >
            <span className="sm:hidden">RSVP</span>
            <span className="hidden sm:inline">Xác nhận tham dự</span>
          </button> */}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full md:hidden ${
              scrolled
                ? "text-[#2A221B] hover:bg-[#EAE0D0]/60"
                : "text-[#FAF7F2] hover:bg-white/10"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#E5DAC9] bg-[#FAF7F2] px-6 py-4 md:hidden"
          >
            <nav aria-label="Menu di động" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="py-1.5 text-sm font-medium text-[#2A221B] hover:text-[#8A6533]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
