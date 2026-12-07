import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Images,
  Sparkles,
} from "lucide-react";
import Lightbox from "yet-another-react-lightbox";

import "yet-another-react-lightbox/styles.css";

import { GALLERY_PHOTOS, GALLERY_PHOTOS_2 } from "../data/weddingData";

import { SectionHeading } from "./SectionHeading";
import { SafeImage } from "./SafeImage";

const AUTOPLAY_DELAY = 5000;
const VISIBLE_RANGE = 2;
const PHOTOS_PER_SPREAD = 4;

const wrapIndex = (index: number, length: number) =>
  ((index % length) + length) % length;

const getRelativePosition = (
  index: number,
  activeIndex: number,
  length: number,
) => {
  let position = index - activeIndex;

  if (position > length / 2) position -= length;
  if (position < -length / 2) position += length;

  return position;
};

/* =====================================================
   SECOND ALBUM - LUXURY WEDDING PHOTOBOOK
===================================================== */

interface PhotobookAlbumProps {
  photos: typeof GALLERY_PHOTOS_2;
  onOpen: (index: number) => void;
  reduceMotion: boolean;
}

function PhotobookAlbum({ photos, onOpen, reduceMotion }: PhotobookAlbumProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const photoCount = photos.length;

  const pageCount = Math.ceil(photoCount / PHOTOS_PER_SPREAD);

  const startIndex = currentPage * PHOTOS_PER_SPREAD;

  const pagePhotos = photos.slice(startIndex, startIndex + PHOTOS_PER_SPREAD);

  const coverPhoto = pagePhotos[0];
  const secondaryPhoto = pagePhotos[1];
  const bottomPhoto = pagePhotos[2];
  const featurePhoto = pagePhotos[3];

  // Đưa người dùng về trang hợp lệ nếu dữ liệu ảnh thay đổi.
  useEffect(() => {
    if (pageCount === 0) {
      setCurrentPage(0);
      return;
    }

    if (currentPage >= pageCount) {
      setCurrentPage(pageCount - 1);
    }
  }, [currentPage, pageCount]);

  const previousPage = useCallback(() => {
    setCurrentPage((current) => Math.max(0, current - 1));
  }, []);

  const nextPage = useCallback(() => {
    setCurrentPage((current) => Math.min(pageCount - 1, current + 1));
  }, [pageCount]);

  const selectPage = useCallback((index: number) => {
    setCurrentPage(index);
  }, []);

  if (!photoCount) return null;

  const pageTransition = reduceMotion
    ? undefined
    : {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      };

  return (
    <section
      id="gallery-album-2"
      className="
        relative mt-24 border-t border-[#DED4C3]/70
        pt-20 sm:mt-28 sm:pt-24
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* =========================================
            ALBUM HEADING
        ========================================= */}

        <SectionHeading
          kicker="Our Wedding Photobook"
          title="Những Trang Kỷ Niệm"
          subtitle="Mỗi trang album là một câu chuyện nhỏ, lưu giữ những khoảnh khắc đẹp nhất trong hành trình yêu thương."
        />

        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#B6A47F]" />

          <Heart
            size={15}
            className="fill-[#9A765D] text-[#9A765D]"
            strokeWidth={1.4}
          />

          <span className="h-px w-10 bg-[#B6A47F]" />
        </div>

        {/* =========================================
            PHOTOBOOK
        ========================================= */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={pageTransition}
          className="mt-12 sm:mt-16"
        >
          <motion.div
            key={currentPage}
            initial={reduceMotion ? false : { opacity: 0.7, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              ease: "easeOut",
            }}
            className="relative mx-auto max-w-[1100px]"
            style={{ perspective: "1600px" }}
          >
            {/* Ambient book shadow */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute -inset-x-4
                bottom-[-14px] h-10 rounded-full
                opacity-30 blur-2xl
              "
              style={{
                background:
                  "radial-gradient(ellipse, #74624E 0%, transparent 70%)",
              }}
            />

            <div
              className="
                relative grid overflow-hidden
                rounded-[18px] border border-[#E5D9C9]
                bg-[#F6F0E8]
                shadow-[0_25px_70px_rgba(75,58,40,0.16)]
                lg:grid-cols-2 lg:rounded-[24px]
              "
            >
              {/* =================================
                  LEFT PAGE
              ================================= */}

              <article
                className="
                  relative flex flex-col
                  bg-[#FFFDF9]
                  p-5 sm:p-8 lg:p-10
                "
              >
                {/* Paper texture */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0
                    opacity-[0.12]
                  "
                  style={{
                    backgroundImage:
                      "radial-gradient(#A89982 0.5px, transparent 0.5px)",
                    backgroundSize: "9px 9px",
                  }}
                />

                <div className="relative">
                  {/* Editorial heading */}
                  <div className="mb-5 flex items-start justify-between gap-4 sm:mb-7">
                    <div>
                      <p
                        className="
                        font-serif text-[30px] leading-none
                        tracking-tight text-[#A85D5D]
                        sm:text-[38px]
                      "
                      >
                        Love at
                      </p>

                      <p
                        className="
                        mt-1 font-serif text-lg italic
                        text-[#A85D5D] sm:text-xl
                      "
                      >
                        first sight
                      </p>
                    </div>

                    <span
                      className="
                      mt-1 text-[9px] uppercase
                      tracking-[0.22em] text-[#A99A88]
                    "
                    >
                      Our Story
                    </span>
                  </div>

                  <p
                    className="
                    mb-5 max-w-md text-[10px]
                    leading-[1.8] text-[#766C60]
                    sm:mb-7 sm:text-[11px]
                  "
                  >
                    {coverPhoto?.caption ||
                      "And when I saw you, I knew an adventure was going to happen and I knew that you were going to be the last love of my life."}
                  </p>

                  {/* Main left photo */}
                  {coverPhoto && (
                    <button
                      type="button"
                      onClick={() => onOpen(startIndex)}
                      aria-label={`Mở ảnh ${coverPhoto.title}`}
                      className="
                        group relative block w-full
                        overflow-hidden bg-[#EAE0D5]
                        text-left
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[#A77C69]
                      "
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <SafeImage
                          src={coverPhoto.src}
                          alt={coverPhoto.title}
                          loading="lazy"
                          className={`
                            h-full w-full object-cover
                            transition-transform duration-700
                            group-hover:scale-[1.04]
                            ${
                              coverPhoto.objectPosition === "top"
                                ? "object-top"
                                : "object-center"
                            }
                          `}
                        />
                      </div>

                      <span
                        className="
                        absolute bottom-3 right-3
                        flex h-8 w-8 items-center justify-center
                        rounded-full border border-white/70
                        bg-black/20 text-white
                        opacity-0 backdrop-blur-sm
                        transition-opacity duration-300
                        group-hover:opacity-100
                      "
                      >
                        <Expand size={14} />
                      </span>
                    </button>
                  )}

                  {/* Small image + editorial text */}
                  <div
                    className="
                    mt-5 grid grid-cols-[0.8fr_1.2fr]
                    gap-4 sm:mt-7 sm:gap-6
                  "
                  >
                    {secondaryPhoto ? (
                      <button
                        type="button"
                        onClick={() => onOpen(startIndex + 1)}
                        aria-label={`Mở ảnh ${secondaryPhoto.title}`}
                        className="
                          group relative overflow-hidden
                          bg-[#EAE0D5]
                          focus-visible:outline-2
                          focus-visible:outline-offset-4
                          focus-visible:outline-[#A77C69]
                        "
                      >
                        <div className="aspect-[4/5] overflow-hidden">
                          <SafeImage
                            src={secondaryPhoto.src}
                            alt={secondaryPhoto.title}
                            loading="lazy"
                            className={`
                              h-full w-full object-cover
                              transition-transform duration-700
                              group-hover:scale-105
                              ${
                                secondaryPhoto.objectPosition === "top"
                                  ? "object-top"
                                  : "object-center"
                              }
                            `}
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="aspect-[4/5] bg-[#F2ECE4]" />
                    )}

                    <div className="flex flex-col justify-center">
                      <p
                        className="
                        font-serif text-[25px] italic
                        leading-tight text-[#A85D5D]
                        sm:text-[34px]
                      "
                      >
                        Remember
                      </p>

                      <p
                        className="
                        font-serif text-lg uppercase
                        leading-tight tracking-wide
                        text-[#6F554A] sm:text-xl
                      "
                      >
                        To keep
                      </p>

                      <p
                        className="
                        font-serif text-[25px] italic
                        leading-tight text-[#A85D5D]
                        sm:text-[34px]
                      "
                      >
                        dreaming!
                      </p>

                      <p
                        className="
                        mt-3 text-[9px] leading-[1.8]
                        text-[#81776C] sm:text-[10px]
                      "
                      >
                        Love is a beautiful dream, shared with the one you
                        adore.
                      </p>
                    </div>
                  </div>

                  {/* Bottom text + image */}
                  <div
                    className="
                    mt-5 grid grid-cols-2 items-end gap-4
                    border-t border-[#E9DED2]
                    pt-5 sm:mt-7 sm:gap-6 sm:pt-6
                  "
                  >
                    <div>
                      <p
                        className="
                        font-serif text-lg italic
                        text-[#A85D5D] sm:text-xl
                      "
                      >
                        And my
                      </p>

                      <p
                        className="
                        font-serif text-sm italic
                        text-[#A85D5D] sm:text-base
                      "
                      >
                        world begins!
                      </p>

                      <p
                        className="
                        mt-2 text-[9px] leading-[1.8]
                        text-[#81776C]
                      "
                      >
                        I will give you my world, my everything, just say the
                        word.
                      </p>
                    </div>

                    {bottomPhoto ? (
                      <button
                        type="button"
                        onClick={() => onOpen(startIndex + 2)}
                        aria-label={`Mở ảnh ${bottomPhoto.title}`}
                        className="
                          group overflow-hidden bg-[#EAE0D5]
                          focus-visible:outline-2
                          focus-visible:outline-offset-4
                          focus-visible:outline-[#A77C69]
                        "
                      >
                        <div className="aspect-[16/10] overflow-hidden">
                          <SafeImage
                            src={bottomPhoto.src}
                            alt={bottomPhoto.title}
                            loading="lazy"
                            className={`
                              h-full w-full object-cover
                              transition-transform duration-700
                              group-hover:scale-105
                              ${
                                bottomPhoto.objectPosition === "top"
                                  ? "object-top"
                                  : "object-center"
                              }
                            `}
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="aspect-[16/10] bg-[#F2ECE4]" />
                    )}
                  </div>
                </div>

                {/* Left page number */}
                <div
                  className="
                  relative mt-auto flex justify-end pt-5
                "
                >
                  <span
                    className="
                    text-[8px] uppercase
                    tracking-[0.25em] text-[#B4A493]
                  "
                  >
                    Memories · {String(startIndex + 1).padStart(2, "0")}
                  </span>
                </div>
              </article>

              {/* Center book spine */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute bottom-0
                  left-1/2 top-0 z-20 hidden w-[2px]
                  -translate-x-1/2
                  bg-gradient-to-r from-[#D0C2B1]
                  via-white/80 to-[#CFC0AF]
                  lg:block
                "
              />

              {/* =================================
                  RIGHT PAGE
              ================================= */}

              <article
                className="
                relative flex min-h-[500px] flex-col
                bg-[#D8AD97] p-4
                sm:p-7 lg:min-h-[650px] lg:p-9
              "
              >
                {/* Warm background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `
                      radial-gradient(
                        ellipse at 20% 20%,
                        rgba(255,255,255,0.38),
                        transparent 55%
                      ),
                      linear-gradient(
                        140deg,
                        #E6C5B1 0%,
                        #C68F79 100%
                      )
                    `,
                  }}
                />

                {/* Inner paper */}
                <div
                  className="
                  relative flex flex-1 flex-col
                  border border-white/60
                  bg-[#FFFCF8] p-4
                  shadow-[0_12px_35px_rgba(75,45,30,0.14)]
                  sm:p-7 lg:p-8
                "
                >
                  {/* Editorial header */}
                  <div
                    className="
                    mb-5 flex items-start justify-between
                    gap-4 sm:mb-7
                  "
                  >
                    <div className="shrink-0">
                      <p
                        className="
                        font-serif text-[32px] italic
                        leading-none text-[#A85D5D]
                        sm:text-[42px]
                      "
                      >
                        You are
                      </p>

                      <p
                        className="
                        mt-1 font-serif text-sm
                        text-[#A85D5D] sm:text-base
                      "
                      >
                        my everything
                      </p>
                    </div>

                    <p
                      className="
                      max-w-[220px] text-[9px]
                      leading-[1.8] text-[#72675B]
                      sm:text-[10px]
                    "
                    >
                      <span
                        className="
                        mr-1 font-serif text-xl
                        text-[#A85D5D]
                      "
                      >
                        “
                      </span>

                      {featurePhoto?.caption ||
                        "And when I saw you, I knew an adventure was going to happen and I knew that you were going to be the last love of my life."}

                      <span
                        className="
                        ml-1 font-serif text-xl
                        text-[#A85D5D]
                      "
                      >
                        ”
                      </span>
                    </p>
                  </div>

                  {/* Feature photograph */}
                  {featurePhoto ? (
                    <button
                      type="button"
                      onClick={() => onOpen(startIndex + 3)}
                      aria-label={`Mở ảnh ${featurePhoto.title}`}
                      className="
                        group relative mx-auto block
                        w-full overflow-hidden bg-[#E8D5C8]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[#A77C69]
                      "
                    >
                      <div
                        className="
                        aspect-[4/5] max-h-[460px]
                        w-full overflow-hidden
                      "
                      >
                        <SafeImage
                          src={featurePhoto.src}
                          alt={featurePhoto.title}
                          loading="lazy"
                          className={`
                            h-full w-full object-cover
                            transition-transform duration-700
                            group-hover:scale-[1.025]
                            ${
                              featurePhoto.objectPosition === "top"
                                ? "object-top"
                                : "object-center"
                            }
                          `}
                        />
                      </div>

                      {/* Expand icon */}
                      <span
                        className="
                        absolute right-3 top-3
                        flex h-9 w-9 items-center justify-center
                        rounded-full border border-white/70
                        bg-black/20 text-white
                        opacity-0 backdrop-blur-sm
                        transition-opacity duration-300
                        group-hover:opacity-100
                      "
                      >
                        <Expand size={15} />
                      </span>
                    </button>
                  ) : (
                    <div
                      className="
                      flex flex-1 flex-col items-center
                      justify-center bg-[#F8F0E9] text-center
                    "
                    >
                      <Heart
                        size={35}
                        strokeWidth={1}
                        className="text-[#B88B78]"
                      />

                      <p
                        className="
                        mt-5 font-serif text-2xl
                        italic text-[#A85D5D]
                      "
                      >
                        Forever together
                      </p>

                      <p
                        className="
                        mt-2 text-[9px] uppercase
                        tracking-[0.2em] text-[#A89786]
                      "
                      >
                        A beautiful memory
                      </p>
                    </div>
                  )}

                  {/* Bottom caption */}
                  <div
                    className="
                    mt-5 flex flex-col items-center
                    text-center sm:mt-6
                  "
                  >
                    <div className="h-px w-10 bg-[#CBB9A5]" />

                    <p
                      className="
                      mt-4 font-serif text-[10px] italic
                      tracking-[0.2em] text-[#796D60]
                      sm:text-xs
                    "
                    >
                      Heartfelt / Lovestruck / Soulmate
                    </p>

                    <p
                      className="
                      mt-2 text-[8px] uppercase
                      tracking-[0.25em] text-[#B19B83]
                    "
                    >
                      Forever & Always
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </motion.div>

          {/* =========================================
              PAGE NAVIGATION
          ========================================= */}

          {pageCount > 1 && (
            <div
              className="
              mt-9 flex flex-col items-center
            "
            >
              <div className="flex items-center gap-5">
                {/* Previous page */}
                <button
                  type="button"
                  disabled={currentPage === 0}
                  onClick={previousPage}
                  aria-label="Trang photobook trước"
                  className="
                    flex h-10 w-10 items-center justify-center
                    rounded-full border border-[#D8C9B5]
                    bg-[#FFFCF7] text-[#786B58]
                    shadow-sm transition-all duration-300
                    hover:border-[#A68B67] hover:text-[#A85D5D]
                    disabled:cursor-not-allowed
                    disabled:opacity-30
                  "
                >
                  <ChevronLeft size={19} />
                </button>

                {/* Page indicators */}
                <div className="flex items-center gap-2">
                  {Array.from({ length: pageCount }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => selectPage(index)}
                      aria-label={`Chuyển đến trang ${index + 1}`}
                      aria-current={currentPage === index ? "page" : undefined}
                      className={`
                          h-2 rounded-full
                          transition-all duration-300
                          ${
                            currentPage === index
                              ? "w-7 bg-[#9A765D]"
                              : "w-2 bg-[#C9BBA7] hover:bg-[#A68B67]"
                          }
                        `}
                    />
                  ))}
                </div>

                {/* Next page */}
                <button
                  type="button"
                  disabled={currentPage >= pageCount - 1}
                  onClick={nextPage}
                  aria-label="Trang photobook tiếp theo"
                  className="
                    flex h-10 w-10 items-center justify-center
                    rounded-full border border-[#D8C9B5]
                    bg-[#FFFCF7] text-[#786B58]
                    shadow-sm transition-all duration-300
                    hover:border-[#A68B67] hover:text-[#A85D5D]
                    disabled:cursor-not-allowed
                    disabled:opacity-30
                  "
                >
                  <ChevronRight size={19} />
                </button>
              </div>

              <p
                className="
                mt-4 text-[9px] font-medium
                uppercase tracking-[0.2em]
                text-[#9A8A75]
              "
              >
                Page {currentPage + 1} / {pageCount}
              </p>
            </div>
          )}

          {/* =========================================
              ALBUM FOOTER
          ========================================= */}

          <div
            className="
            mt-10 flex flex-col items-center
            text-center
          "
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#C8B28F]" />

              <Heart size={14} className="fill-[#A77C69] text-[#A77C69]" />

              <span className="h-px w-10 bg-[#C8B28F]" />
            </div>

            <p
              className="
              mt-4 font-serif text-sm italic
              text-[#897966] sm:text-base
            "
            >
              A lifetime of love, captured in every frame.
            </p>

            <p
              className="
              mt-3 text-[9px] font-medium
              uppercase tracking-[0.24em]
              text-[#A18A68]
            "
            >
              Our Wedding Memories
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =====================================================
   MAIN GALLERY
===================================================== */

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [isPaused, setIsPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const photos = GALLERY_PHOTOS;
  const photos2 = GALLERY_PHOTOS_2;

  const photoCount = photos.length;

  // Slides bao gồm ảnh của cả hai album.
  const allPhotos = useMemo(() => [...photos, ...photos2], [photos, photos2]);

  const slides = useMemo(
    () =>
      allPhotos.map((photo) => ({
        src: photo.src,
        title: photo.title,
        description: photo.caption,
      })),
    [allPhotos],
  );

  /* =========================================
     MAIN GALLERY NAVIGATION
  ========================================= */

  const goTo = useCallback(
    (index: number) => {
      if (photoCount === 0) return;

      setActiveIndex(wrapIndex(index, photoCount));
    },
    [photoCount],
  );

  const next = useCallback(() => {
    if (photoCount === 0) return;

    setActiveIndex((current) => wrapIndex(current + 1, photoCount));
  }, [photoCount]);

  const previous = useCallback(() => {
    if (photoCount === 0) return;

    setActiveIndex((current) => wrapIndex(current - 1, photoCount));
  }, [photoCount]);

  /* =========================================
     LIGHTBOX
  ========================================= */

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(-1);
  }, []);

  // Album 2 sử dụng index nối tiếp sau album 1.
  const openAlbum2Lightbox = useCallback(
    (index: number) => {
      setLightboxIndex(photoCount + index);
    },
    [photoCount],
  );

  /* =========================================
     AUTOPLAY
  ========================================= */

  useEffect(() => {
    if (photoCount <= 1 || isPaused || lightboxIndex >= 0 || reduceMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.hidden) return;

      setActiveIndex((current) => wrapIndex(current + 1, photoCount));
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [photoCount, isPaused, lightboxIndex, reduceMotion]);

  /* =========================================
     KEYBOARD NAVIGATION
  ========================================= */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (lightboxIndex >= 0 || photoCount <= 1) {
        return;
      }

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, previous, lightboxIndex, photoCount]);

  /* =========================================
     CARD TRANSITION
  ========================================= */

  const cardTransition = reduceMotion
    ? "none"
    : [
        "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
        "opacity 550ms ease",
        "border-color 450ms ease",
      ].join(", ");

  return (
    <section
      id="gallery"
      className="
        relative isolate overflow-hidden
        bg-[#FAF8F3]
        py-20 sm:py-24 lg:py-28
      "
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onTouchCancel={() => setIsPaused(false)}
    >
      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(
                ellipse at 15% 20%,
                rgba(221, 226, 201, 0.38),
                transparent 42%
              ),
              radial-gradient(
                ellipse at 85% 80%,
                rgba(232, 215, 195, 0.4),
                transparent 42%
              )
            `,
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#647044 0.7px, transparent 0.7px)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
        {/* =========================================
            ALBUM 1 - 3D GALLERY
        ========================================= */}

        {photoCount > 0 ? (
          <>
            <SectionHeading
              kicker="A Collection Of Beautiful Moments"
              title="Album Ảnh Cưới"
              subtitle="Lưu giữ những khoảnh khắc đáng nhớ trên hành trình yêu thương của chúng tôi."
            />

            {/* Heading ornament */}
            <div
              className="
              mt-7 flex items-center justify-center gap-3
            "
            >
              <span className="h-px w-10 bg-[#B6A47F]" />

              <Heart
                size={15}
                className="fill-[#9A765D] text-[#9A765D]"
                strokeWidth={1.4}
              />

              <span className="h-px w-10 bg-[#B6A47F]" />
            </div>

            {/* Gallery entrance animation */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mt-10 sm:mt-14"
            >
              {/* 3D Gallery Stage */}
              <div
                className="
                  relative mx-auto flex
                  h-[min(150vw,720px)]
                  min-h-[430px] w-full
                  max-w-[1100px] items-center justify-center
                  sm:min-h-[560px] lg:h-[700px]
                "
                style={{
                  perspective: "1400px",
                  perspectiveOrigin: "50% 50%",
                }}
              >
                {/* Ambient light */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute left-1/2
                    top-1/2 h-[65%] w-[65%]
                    -translate-x-1/2 -translate-y-1/2
                  "
                  style={{
                    background:
                      "radial-gradient(ellipse, rgba(215,200,169,0.34) 0%, rgba(215,200,169,0.12) 38%, transparent 72%)",
                  }}
                />

                {/* Only 5 photos mounted at a time */}
                {photos.map((photo, index) => {
                  const position = getRelativePosition(
                    index,
                    activeIndex,
                    photoCount,
                  );

                  const distance = Math.abs(position);

                  const isActive = position === 0;
                  const isVisible = distance <= VISIBLE_RANGE;

                  if (!isVisible) return null;

                  const scale =
                    distance === 0 ? 1 : distance === 1 ? 0.84 : 0.68;

                  const rotateY =
                    position === 0
                      ? 0
                      : position > 0
                        ? distance === 1
                          ? -16
                          : -25
                        : distance === 1
                          ? 16
                          : 25;

                  const opacity =
                    distance === 0 ? 1 : distance === 1 ? 0.84 : 0.46;

                  const offset =
                    distance === 0
                      ? "0px"
                      : distance === 1
                        ? "clamp(84px, 15vw, 185px)"
                        : "clamp(168px, 30vw, 370px)";

                  const horizontalSign = position < 0 ? "-" : "+";

                  const zOffset =
                    distance === 0 ? 60 : distance === 1 ? -80 : -170;

                  const transform = `
                    translate3d(
                      calc(-50% ${horizontalSign} ${offset}),
                      -50%,
                      ${zOffset}px
                    )
                    rotateY(${rotateY}deg)
                    scale(${scale})
                  `;

                  return (
                    <button
                      key={photo.id}
                      type="button"
                      aria-label={
                        isActive
                          ? `Mở ảnh ${photo.title}`
                          : `Chọn ảnh ${photo.title}`
                      }
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => {
                        if (isActive) {
                          openLightbox(index);
                        } else {
                          goTo(index);
                        }
                      }}
                      className={`
                        absolute left-1/2 top-1/2
                        block w-[min(70vw,330px)]
                        overflow-hidden rounded-[22px]
                        border bg-[#EAE5DC] text-left
                        outline-none
                        sm:rounded-[26px]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[#8C9A69]
                        ${isActive ? "border-white/95" : "border-white/40"}
                      `}
                      style={{
                        aspectRatio: "9 / 16",
                        transform,
                        transformStyle: "preserve-3d",
                        transformOrigin: "center center",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transition: cardTransition,
                        opacity,
                        zIndex: isActive ? 30 : distance === 1 ? 20 : 10,
                        pointerEvents: isVisible ? "auto" : "none",
                        willChange: "transform, opacity",
                        boxShadow: isActive
                          ? "0 28px 65px rgba(46, 38, 28, 0.25)"
                          : "0 18px 45px rgba(46, 38, 28, 0.16)",
                      }}
                    >
                      {/* Photo */}
                      <SafeImage
                        src={photo.src}
                        alt={photo.title}
                        loading={distance <= 1 ? "eager" : "lazy"}
                        className={`
                          h-full w-full object-cover
                          ${
                            photo.objectPosition === "top"
                              ? "object-top"
                              : "object-center"
                          }
                        `}
                      />

                      {/* Image overlay */}
                      <div
                        className={`
                          pointer-events-none absolute inset-0
                          ${
                            isActive
                              ? "bg-gradient-to-t from-black/65 via-black/0 to-black/5"
                              : "bg-black/20"
                          }
                        `}
                      />

                      {/* Inner decorative frame */}
                      <div
                        className={`
                          pointer-events-none absolute inset-2
                          rounded-[16px] border
                          sm:inset-3 sm:rounded-[19px]
                          ${isActive ? "border-white/50" : "border-white/25"}
                        `}
                      />

                      {/* Active photo caption */}
                      {isActive && (
                        <div
                          className="
                          pointer-events-none absolute
                          inset-x-0 bottom-0
                          p-5 text-center text-white sm:p-7
                        "
                        >
                          <p
                            className="
                            text-[9px] font-medium
                            uppercase tracking-[0.25em]
                            text-[#E8D3AA] sm:text-[10px]
                          "
                          >
                            A Moment To Remember
                          </p>

                          <div
                            className="
                            mx-auto mt-3 h-px w-10 bg-white/60
                          "
                          />
                        </div>
                      )}

                      {/* Expand indicator */}
                      {isActive && (
                        <span
                          className="
                          absolute right-4 top-4
                          flex h-9 w-9 items-center
                          justify-center rounded-full
                          border border-white/60
                          bg-black/20 text-white
                          transition-transform duration-300
                          hover:scale-110
                        "
                        >
                          <Expand size={16} strokeWidth={1.5} />
                        </span>
                      )}

                      {/* Subtle highlight */}
                      {isActive && (
                        <div
                          aria-hidden="true"
                          className="
                            pointer-events-none absolute inset-0
                          "
                          style={{
                            background:
                              "linear-gradient(125deg, rgba(255,255,255,0.08) 0%, transparent 28%, transparent 100%)",
                          }}
                        />
                      )}
                    </button>
                  );
                })}

                {/* Previous */}
                {photoCount > 1 && (
                  <button
                    type="button"
                    onClick={previous}
                    aria-label="Ảnh trước"
                    className="
                      absolute left-1 top-1/2 z-40
                      flex h-10 w-10 -translate-y-1/2
                      items-center justify-center
                      rounded-full border border-[#D9CBB4]
                      bg-[#FFFCF7] text-[#536438]
                      shadow-lg transition-all duration-300
                      hover:scale-110 hover:border-[#8C9A69]
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[#8C9A69]
                      sm:left-8 sm:h-12 sm:w-12
                      lg:left-16
                    "
                  >
                    <ChevronLeft size={21} strokeWidth={1.7} />
                  </button>
                )}

                {/* Next */}
                {photoCount > 1 && (
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Ảnh tiếp theo"
                    className="
                      absolute right-1 top-1/2 z-40
                      flex h-10 w-10 -translate-y-1/2
                      items-center justify-center
                      rounded-full border border-[#D9CBB4]
                      bg-[#FFFCF7] text-[#536438]
                      shadow-lg transition-all duration-300
                      hover:scale-110 hover:border-[#8C9A69]
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[#8C9A69]
                      sm:right-8 sm:h-12 sm:w-12
                      lg:right-16
                    "
                  >
                    <ChevronRight size={21} strokeWidth={1.7} />
                  </button>
                )}
              </div>

              {/* =====================================
                  PAGINATION
              ===================================== */}

              <div
                className="
                relative z-30 mt-2 flex flex-col
                items-center
              "
              >
                {photoCount > 1 && (
                  <div
                    className="
                    flex max-w-full flex-wrap
                    items-center justify-center gap-2.5
                  "
                  >
                    {photos.map((photo, index) => {
                      const isActive = activeIndex === index;

                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => goTo(index)}
                          aria-label={`Chuyển đến ảnh ${photo.title}`}
                          aria-current={isActive ? "true" : undefined}
                          className="
                            group flex h-7
                            items-center justify-center
                          "
                        >
                          <span
                            className={`
                              block h-2 rounded-full
                              transition-[width,opacity,background-color]
                              duration-300 ease-out
                              ${
                                isActive
                                  ? "w-7 bg-[#65794A] opacity-100"
                                  : "w-2 bg-[#A9B397] opacity-60 group-hover:bg-[#7D8D67]"
                              }
                            `}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Gallery footer */}
                <div
                  className="
                  mt-5 flex items-center gap-2
                  text-[#8B806C]
                "
                >
                  <Sparkles
                    size={13}
                    className="text-[#A18A62]"
                    strokeWidth={1.5}
                  />

                  <span
                    className="
                    text-[9px] font-medium
                    uppercase tracking-[0.22em]
                    sm:text-[10px]
                  "
                  >
                    Our Beautiful Memories
                  </span>
                </div>

                <p
                  className="
                  mt-2 text-center font-serif
                  text-xs italic text-[#9A8A75]
                "
                >
                  Chạm vào những khung hình để khám phá từng khoảnh khắc
                </p>
              </div>
            </motion.div>

            {/* Closing message */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                mt-14 flex flex-col items-center
                text-center sm:mt-16
              "
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C8B28F]" />

                <Heart size={15} className="fill-[#A77C69] text-[#A77C69]" />

                <span className="h-px w-10 bg-[#C8B28F]" />
              </div>

              <p
                className="
                mt-5 max-w-lg font-serif
                text-sm italic leading-7
                text-[#81735F] sm:text-base
              "
              >
                "The best thing to hold onto in life is each other."
              </p>

              <p
                className="
                mt-3 text-[9px] font-medium
                uppercase tracking-[0.24em]
                text-[#A18A68]
              "
              >
                With Love, The Happy Couple
              </p>
            </motion.div>
          </>
        ) : (
          <div className="py-12 text-center">
            <SectionHeading
              kicker="Our Memories"
              title="Album Ảnh Cưới"
              subtitle="Những khoảnh khắc đẹp đang được chuẩn bị."
            />

            <Images className="mx-auto mt-10 text-[#A78B62]" size={34} />

            <p
              className="
              mt-4 font-serif text-[#77644E]
            "
            >
              Album ảnh đang được cập nhật
            </p>
          </div>
        )}

        {/* =========================================
            ALBUM 2 - PHOTOBOOK
            Hiển thị ngay dưới album 3D
        ========================================= */}

        <PhotobookAlbum
          photos={photos2}
          onOpen={openAlbum2Lightbox}
          reduceMotion={Boolean(reduceMotion)}
        />
      </div>

      {/* =========================================
          SHARED FULLSCREEN LIGHTBOX
          Dùng chung cho cả hai album
      ========================================= */}

      <Lightbox
        open={lightboxIndex >= 0}
        index={Math.max(0, lightboxIndex)}
        close={closeLightbox}
        slides={slides}
        animation={{
          fade: reduceMotion ? 0 : 250,
          swipe: reduceMotion ? 0 : 350,
        }}
      />
    </section>
  );
}
