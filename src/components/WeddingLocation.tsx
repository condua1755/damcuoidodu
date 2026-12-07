import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Clock,
  Sparkles,
  Heart,
  MapPinned,
  Compass,
} from "lucide-react";

import { CEREMONY_VENUES } from "../data/weddingData";
import { copyToClipboard } from "../utils/clipboard";
import { buildGoogleMapsEmbedUrl } from "../utils/maps";
import { SectionHeading } from "./SectionHeading";

/* ==========================================
   TYPES
========================================== */

interface Coordinates {
  lat: number;
  lng: number;
}

interface VenueMapState {
  loaded: boolean;
  error: boolean;
}

/* ==========================================
   GPS COORDINATE PARSER
========================================== */

/**
 * coordinatesLabel should preferably contain decimal GPS:
 * 10.123456, 105.123456
 *
 * The function deliberately avoids interpreting DMS
 * coordinates as decimal coordinates.
 */
function parseVenueCoordinates(coordinatesLabel?: string): Coordinates | null {
  if (!coordinatesLabel) return null;

  const matches = coordinatesLabel.match(/-?\d{1,3}\.\d{4,}/g);

  if (!matches || matches.length < 2) {
    return null;
  }

  const lat = Number(matches[0]);
  const lng = Number(matches[1]);

  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    lat < -90 ||
    lat > 90 ||
    lng < -180 ||
    lng > 180
  ) {
    return null;
  }

  return { lat, lng };
}

/* ==========================================
   GOOGLE MAPS URL BUILDER
========================================== */

function getVenueMapUrls(venue: (typeof CEREMONY_VENUES)[number]) {
  const coordinates = parseVenueCoordinates(venue.coordinatesLabel);

  if (coordinates) {
    const destination = `${coordinates.lat},${coordinates.lng}`;

    return {
      embedUrl: `https://www.google.com/maps?q=${encodeURIComponent(destination)}&z=17&output=embed`,

      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`,

      hasExactCoordinates: true,
    };
  }

  return {
    embedUrl: buildGoogleMapsEmbedUrl(venue.address, 17),

    directionsUrl: venue.mapsUrl,

    hasExactCoordinates: false,
  };
}

/* ==========================================
   DECORATIVE GOLDEN DIVIDER
========================================== */

function GoldenDivider() {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C7A36D]" />

      <Sparkles size={14} strokeWidth={1.3} className="text-[#B58B59]" />

      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C7A36D]" />
    </div>
  );
}

/* ==========================================
   MAP LOADING PLACEHOLDER
========================================== */

function MapPlaceholder() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#F6F0E6] text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DEC69F] bg-white">
        <MapPin size={20} className="text-[#A47A4E]" />
      </div>

      <div>
        <p className="font-display text-lg text-[#594535]">
          Đang kết nối bản đồ
        </p>

        <p className="mt-1 text-[10px] text-[#9B866D]">
          Google Maps · Địa điểm tổ chức
        </p>
      </div>

      <div className="h-1 w-24 overflow-hidden rounded-full bg-[#E9DDC9]">
        <div className="map-loading-progress h-full rounded-full bg-[#BA9664]" />
      </div>
    </div>
  );
}

/* ==========================================
   MAP FRAME
========================================== */

interface MapFrameProps {
  venue: (typeof CEREMONY_VENUES)[number];
}

function MapFrame({ venue }: MapFrameProps) {
  const [mapState, setMapState] = useState<VenueMapState>({
    loaded: false,
    error: false,
  });

  const mapUrls = getVenueMapUrls(venue);

  return (
    <div className="location-map-frame group/map">
      {/* Map header */}
      <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[#E9DDCB] bg-[#FFFCF7] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8D8BE] bg-[#F8F0E3]">
            <MapPinned size={16} className="text-[#A98152]" />
          </div>

          <div className="min-w-0 text-left">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#66503A]">
              Google Maps
            </p>

            <p className="mt-0.5 truncate text-[10px] text-[#9A8873]">
              {venue.sideTitle}
            </p>
          </div>
        </div>

        <a
          href={mapUrls.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E4D4BA] bg-[#FBF7EF] px-3 py-2 text-[10px] font-semibold text-[#89683F] transition-colors hover:border-[#B99362] hover:bg-[#F3E8D5]"
        >
          Mở bản đồ
          <ExternalLink size={12} />
        </a>
      </div>

      {/* Map viewport */}
      <div className="location-map-viewport relative h-[270px] w-full bg-[#EEE8DC] sm:h-[310px] lg:h-[320px]">
        {mapState.error ? (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
            <MapPin size={30} className="text-[#A98152]" />

            <p className="mt-3 font-display text-lg text-[#594535]">
              Không thể tải bản đồ
            </p>

            <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#8E7B66]">
              Bạn có thể mở Google Maps để xem vị trí và chỉ đường.
            </p>

            <a
              href={mapUrls.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#8B6049] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <Navigation size={14} />
              Mở Google Maps
            </a>
          </div>
        ) : (
          <>
            {!mapState.loaded && <MapPlaceholder />}

            <iframe
              title={`Google Maps – ${venue.sideTitle} – ${venue.address}`}
              src={mapUrls.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              onLoad={() =>
                setMapState({
                  loaded: true,
                  error: false,
                })
              }
              onError={() =>
                setMapState({
                  loaded: false,
                  error: true,
                })
              }
              className={`absolute inset-0 z-0 h-full w-full border-0 transition-opacity duration-500 ${
                mapState.loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        )}
      </div>

      {/* Map bottom information */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E9DDCB] bg-[#FFFCF7] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#9B8E6A]" />

          <span className="truncate text-[10px] text-[#82705D]">
            {venue.coordinatesLabel || "Vị trí tư gia"}
          </span>
        </div>

        <span
          className={`shrink-0 text-[9px] font-medium ${
            mapUrls.hasExactCoordinates ? "text-[#68836A]" : "text-[#A27B4A]"
          }`}
        >
          {mapUrls.hasExactCoordinates ? "GPS coordinates" : "Address location"}
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export function WeddingLocation() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyTimerRef = useRef<number | null>(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  /* Copy address */
  const handleCopyAddress = async (id: string, text: string) => {
    const success = await copyToClipboard(text);

    if (!success) return;

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    setCopiedId(id);

    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      copyTimerRef.current = null;
    }, 2400);
  };

  return (
    <section
      id="location"
      className="relative isolate overflow-hidden bg-[#F8F4ED] py-24 sm:py-28 lg:py-32"
    >
      {/* ====================================== */}
      {/* BACKGROUND DECORATION */}
      {/* ====================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#806344 0.7px, transparent 0.7px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="absolute -left-36 top-20 h-80 w-80 rounded-full bg-[#EAD7B8]/20 blur-3xl" />

        <div className="absolute -right-36 bottom-10 h-80 w-80 rounded-full bg-[#BD9880]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
        {/* ====================================== */}
        {/* SECTION HEADING */}
        {/* ====================================== */}

        <SectionHeading
          kicker="Our Wedding Venues"
          title="Địa Điểm Tổ Chức"
          subtitle="Chúng tôi trân trọng kính mời quý khách đến chung vui tại tư gia hai gia đình. Hãy xem vị trí và lịch trình bên dưới để thuận tiện cho việc di chuyển."
        />

        <div className="mt-8">
          <GoldenDivider />
        </div>

        {/* ====================================== */}
        {/* LOCATION CARDS */}
        {/* ====================================== */}

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-9">
          {CEREMONY_VENUES.map((venue, index) => {
            const isCopied = copiedId === venue.id;

            const mapUrls = getVenueMapUrls(venue);

            return (
              <motion.article
                key={venue.id}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 30,
                      }
                }
                whileInView={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 1,
                        y: 0,
                      }
                }
                viewport={{
                  once: true,
                  amount: 0.12,
                }}
                transition={{
                  duration: 0.75,
                  delay: reduceMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="location-luxury-card group relative flex h-full flex-col overflow-hidden rounded-[25px] border border-[#E4D5BE] bg-[#FFFCF7] shadow-[0_12px_45px_rgba(76,53,33,0.06)] transition-shadow duration-500 hover:shadow-[0_20px_55px_rgba(76,53,33,0.11)] sm:rounded-[30px]"
              >
                {/* Card golden light */}
                <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#EAD8B9]/20 blur-3xl" />

                {/* Decorative frame */}
                <div className="pointer-events-none absolute inset-[9px] rounded-[19px] border border-[#F0E6D7] sm:inset-[12px] sm:rounded-[23px]" />

                {/* ====================================== */}
                {/* VENUE HEADER */}
                {/* ====================================== */}

                <div className="relative z-10 px-6 pb-5 pt-8 sm:px-8 sm:pt-9">
                  {/* Header meta */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E5D3B5] bg-[#F9F1E5] px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#977349] sm:text-[10px]">
                      <MapPin size={13} />

                      {venue.ceremonyTitle}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#92744D] sm:text-xs">
                      <Calendar size={14} />

                      {venue.dateLabel}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#AA9273]">
                        Wedding Venue
                      </p>

                      <h3 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#49352A] sm:text-[35px]">
                        {venue.sideTitle}
                      </h3>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E7D7C1] bg-[#FAF4E9] transition-transform duration-500 group-hover:rotate-12">
                      <Compass
                        size={21}
                        strokeWidth={1.3}
                        className="text-[#A58154]"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="mt-5 flex items-start gap-3">
                    <MapPinned
                      size={19}
                      className="mt-0.5 shrink-0 text-[#AD8152]"
                      strokeWidth={1.5}
                    />

                    <p className="text-sm font-medium leading-7 text-[#514237] sm:text-[15px]">
                      {venue.address}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#EDE3D5] py-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F0E5]">
                        <Clock size={16} className="text-[#A47C4D]" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#AA9273]">
                          Thời gian
                        </p>

                        <p className="mt-1 text-xs font-medium leading-relaxed text-[#544439]">
                          {venue.timeLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F0E5]">
                        <Calendar size={16} className="text-[#A47C4D]" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#AA9273]">
                          Âm lịch
                        </p>

                        <p className="mt-1 text-xs font-medium leading-relaxed text-[#544439]">
                          {venue.lunarDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Note */}
                  <p className="mt-4 text-xs leading-6 text-[#8B7966]">
                    {venue.note}
                  </p>
                </div>

                {/* ====================================== */}
                {/* GOOGLE MAP */}
                {/* ====================================== */}

                <div className="relative z-10 mx-4 mt-1 sm:mx-6">
                  <MapFrame venue={venue} />
                </div>

                {/* ====================================== */}
                {/* CARD FOOTER */}
                {/* ====================================== */}

                <div className="relative z-10 mt-auto flex flex-col gap-3 px-5 pb-7 pt-6 sm:flex-row sm:flex-wrap sm:px-7">
                  {/* Directions */}
                  <a
                    href={mapUrls.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="location-direction-button inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#A78055] bg-gradient-to-r from-[#815B45] to-[#A77A59] px-5 py-3 text-xs font-semibold tracking-wide text-[#FFF9F0] shadow-[0_6px_17px_rgba(117,79,51,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(117,79,51,0.22)]"
                  >
                    <Navigation size={16} />
                    Chỉ đường Google Maps
                    <ExternalLink size={13} />
                  </a>

                  {/* Copy address */}
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyAddress(
                        venue.id,
                        `${venue.sideTitle}: ${venue.address}`,
                      )
                    }
                    className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DDCBB0] bg-[#FAF6EF] px-5 py-3 text-xs font-semibold text-[#806344] transition-colors duration-300 hover:border-[#B99768] hover:bg-[#F2E8D8]"
                  >
                    {isCopied ? (
                      <>
                        <Check size={16} className="text-emerald-700" />
                        Đã sao chép
                      </>
                    ) : (
                      <>
                        <Copy size={15} />
                        Sao chép địa chỉ
                      </>
                    )}
                  </button>
                </div>

                {/* Bottom ornament */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D8B98B] to-transparent" />
              </motion.article>
            );
          })}
        </div>

        {/* ====================================== */}
        {/* FINAL MESSAGE */}
        {/* ====================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 18,
                }
          }
          whileInView={
            reduceMotion
              ? undefined
              : {
                  opacity: 1,
                  y: 0,
                }
          }
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col items-center text-center"
        >
          <GoldenDivider />

          <Heart size={17} className="mt-5 fill-[#B88873] text-[#B88873]" />

          <p className="mt-4 max-w-xl font-serif text-sm italic leading-7 text-[#88745F] sm:text-base">
            Chúng tôi rất mong được đón tiếp và cùng bạn chia sẻ những khoảnh
            khắc đáng nhớ trong ngày trọng đại.
          </p>

          <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#AD8E68]">
            We Cannot Wait To See You
          </p>
        </motion.div>
      </div>
    </section>
  );
}
