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

import { GALLERY_PHOTOS } from "../data/weddingData";
import { SectionHeading } from "./SectionHeading";
import { SafeImage } from "./SafeImage";

const AUTOPLAY_DELAY = 5000;
const VISIBLE_RANGE = 2;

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

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [isPaused, setIsPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const photos = GALLERY_PHOTOS;
  const photoCount = photos.length;

  // Slides chỉ được tạo lại khi danh sách ảnh thay đổi.
  const slides = useMemo(
    () =>
      photos.map((photo) => ({
        src: photo.src,
        title: photo.title,
        description: photo.caption,
      })),
    [photos],
  );

  // Navigation sử dụng functional state để callback luôn ổn định.
  const goTo = useCallback(
    (index: number) => {
      if (!photoCount) return;

      setActiveIndex(wrapIndex(index, photoCount));
    },
    [photoCount],
  );

  const next = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current + 1, photoCount));
  }, [photoCount]);

  const previous = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current - 1, photoCount));
  }, [photoCount]);

  // Autoplay: không chạy khi hover, mở Lightbox hoặc tab bị ẩn.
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

  // Keyboard navigation.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (lightboxIndex >= 0) return;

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
  }, [next, previous, lightboxIndex]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(-1);
  };

  if (!photoCount) {
    return (
      <section id="gallery" className="bg-[#FAF8F3] py-24 text-center">
        <SectionHeading
          kicker="Our Memories"
          title="Album Ảnh Cưới"
          subtitle="Những khoảnh khắc đẹp đang được chuẩn bị."
        />

        <Images className="mx-auto mt-10 text-[#A78B62]" size={34} />

        <p className="mt-4 font-serif text-[#77644E]">
          Album ảnh đang được cập nhật
        </p>
      </section>
    );
  }

  // Chuyển động CSS thay cho nhiều animation JS trên từng ảnh.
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
      className="relative isolate overflow-hidden bg-[#FAF8F3] py-20 sm:py-24 lg:py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onTouchCancel={() => setIsPaused(false)}
    >
      {/* Static luxury background - no continuous blur animation */}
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
        <SectionHeading
          kicker="A Collection Of Beautiful Moments"
          title="Album Ảnh Cưới"
          subtitle="Lưu giữ những khoảnh khắc đáng nhớ trên hành trình yêu thương của chúng tôi."
        />

        {/* Heading ornament */}
        <div className="mt-7 flex items-center justify-center gap-3">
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
            className="relative mx-auto flex h-[min(150vw,720px)] min-h-[430px] w-full max-w-[1100px] items-center justify-center sm:min-h-[560px] lg:h-[700px]"
            style={{
              perspective: "1400px",
              perspectiveOrigin: "50% 50%",
            }}
          >
            {/* Static ambient light behind the photos */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(215,200,169,0.34) 0%, rgba(215,200,169,0.12) 38%, transparent 72%)",
              }}
            />

            {/* Only 5 photos are mounted at a time */}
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

              const scale = distance === 0 ? 1 : distance === 1 ? 0.84 : 0.68;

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

              const opacity = distance === 0 ? 1 : distance === 1 ? 0.84 : 0.46;

              const offset =
                distance === 0
                  ? "0px"
                  : distance === 1
                    ? "clamp(84px, 15vw, 185px)"
                    : "clamp(168px, 30vw, 370px)";

              const horizontalSign = position < 0 ? "-" : "+";

              const zOffset = distance === 0 ? 60 : distance === 1 ? -80 : -170;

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
                    className={`h-full w-full object-cover ${
                      photo.objectPosition === "top"
                        ? "object-top"
                        : "object-center"
                    }`}
                  />

                  {/* Image overlay - static, no filter animation */}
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
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-center text-white sm:p-7">
                      <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-[#E8D3AA] sm:text-[10px]">
                        A Moment To Remember
                      </p>

                      <div className="mx-auto mt-3 h-px w-10 bg-white/60" />
                    </div>
                  )}

                  {/* Expand indicator */}
                  {isActive && (
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white transition-transform duration-300 hover:scale-110">
                      <Expand size={16} strokeWidth={1.5} />
                    </span>
                  )}

                  {/* Static subtle highlight */}
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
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
                  shadow-lg
                  transition-all duration-300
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
                  shadow-lg
                  transition-all duration-300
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

          {/* Pagination */}
          <div className="relative z-30 mt-2 flex flex-col items-center">
            {photoCount > 1 && (
              <div className="flex max-w-full flex-wrap items-center justify-center gap-2.5">
                {photos.map((photo, index) => {
                  const isActive = activeIndex === index;

                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={`Chuyển đến ảnh ${photo.title}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group flex h-7 items-center justify-center"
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
            <div className="mt-5 flex items-center gap-2 text-[#8B806C]">
              <Sparkles
                size={13}
                className="text-[#A18A62]"
                strokeWidth={1.5}
              />

              <span className="text-[9px] font-medium uppercase tracking-[0.22em] sm:text-[10px]">
                Our Beautiful Memories
              </span>
            </div>

            <p className="mt-2 text-center font-serif text-xs italic text-[#9A8A75]">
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
          className="mt-14 flex flex-col items-center text-center sm:mt-16"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#C8B28F]" />

            <Heart size={15} className="fill-[#A77C69] text-[#A77C69]" />

            <span className="h-px w-10 bg-[#C8B28F]" />
          </div>

          <p className="mt-5 max-w-lg font-serif text-sm italic leading-7 text-[#81735F] sm:text-base">
            "The best thing to hold onto in life is each other."
          </p>

          <p className="mt-3 text-[9px] font-medium uppercase tracking-[0.24em] text-[#A18A68]">
            With Love, The Happy Couple
          </p>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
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
