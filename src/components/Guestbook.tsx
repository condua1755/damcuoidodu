import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from "firebase/firestore";
import { Heart, Loader2, Send, Sparkles } from "lucide-react";
import { GuestbookEntry, INITIAL_GUESTBOOK } from "../data/weddingData";
import { db, handleFirestoreError, OperationType } from "../lib/firebase";
import { validateGuestbook } from "../utils/validation";
import { SectionHeading } from "./SectionHeading";

interface GuestbookProps {
  onToast: (message: string) => void;
}

const WISH_TONES = [
  { id: "ấm áp", label: "Ấm áp" },
  { id: "trang trọng", label: "Trang trọng" },
  { id: "vui tươi", label: "Vui tươi" },
  { id: "thơ lục bát", label: "Thơ lục bát" },
] as const;

type WishTone = (typeof WISH_TONES)[number]["id"];

export function Guestbook({ onToast }: GuestbookProps) {
  const [liveEntries, setLiveEntries] = useState<GuestbookEntry[]>([]);
  const [author, setAuthor] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [aiTone, setAiTone] = useState<WishTone>("ấm áp");
  const [aiKeywords, setAiKeywords] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiAssisted, setAiAssisted] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const wishesQuery = query(
      collection(db, "guestbook_entries"),
      orderBy("createdAt", "desc"),
      limit(50),
    );

    const unsubscribe = onSnapshot(
      wishesQuery,
      (snapshot) => {
        const docs: GuestbookEntry[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const ts = data.createdAt as Timestamp | null | undefined;
          return {
            id: docSnap.id,
            author: typeof data.author === "string" ? data.author : "Khách mời",
            relation:
              typeof data.relation === "string"
                ? data.relation
                : "Khách mời thân thiết",
            message: typeof data.message === "string" ? data.message : "",
            aiAssisted: Boolean(data.aiAssisted),
            createdAt:
              ts && typeof ts.toDate === "function"
                ? ts.toDate().toISOString()
                : new Date().toISOString(),
          };
        });
        setLiveEntries(docs);
      },
      (err) => {
        console.error("Firestore guestbook listener error:", err);
      },
    );

    return () => {
      unsubscribe();
    };
  }, []);

  const entries = [...liveEntries, ...INITIAL_GUESTBOOK];

  const handleGenerateAiWish = async () => {
    setAiError(null);
    setAiGenerating(true);

    try {
      const response = await fetch("/api/chatgpt/wish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tone: aiTone,
          author: author.trim(),
          relation: relation.trim(),
          keywords: aiKeywords.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.wish !== "string" || !data.wish.trim()) {
        throw new Error(
          typeof data.error === "string" && data.error
            ? data.error
            : "Không thể soạn lời chúc AI lúc này.",
        );
      }

      setMessage(data.wish.trim().slice(0, 500));
      setAiAssisted(true);
      setErrors((prev) => {
        const next = { ...prev };
        delete next.message;
        return next;
      });
      onToast(
        "AI đã gợi ý lời chúc — bạn có thể chỉnh sửa thêm trước khi gửi!",
      );
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : "Không thể kết nối trợ lý soạn lời chúc.",
      );
    } finally {
      setAiGenerating(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateGuestbook({ author, relation, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const entryId = `gb_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const cleanAuthor = author.trim().slice(0, 80);
    const cleanRelation = (relation.trim() || "Khách mời thân thiết").slice(
      0,
      80,
    );
    const cleanMessage = message.trim().slice(0, 500);

    try {
      await setDoc(doc(db, "guestbook_entries", entryId), {
        author: cleanAuthor,
        relation: cleanRelation,
        message: cleanMessage,
        aiAssisted,
        createdAt: serverTimestamp(),
      });

      setAuthor("");
      setRelation("");
      setMessage("");
      setAiKeywords("");
      setAiAssisted(false);
      setAiError(null);
      onToast("Lời chúc của bạn đã được lưu vào Sổ Lưu Bút!");
    } catch (err) {
      try {
        handleFirestoreError(
          err,
          OperationType.CREATE,
          `guestbook_entries/${entryId}`,
        );
      } catch {
        setSubmitError(
          "Không thể lưu lời chúc lên hệ thống, vui lòng thử lại.",
        );
        onToast("Không thể lưu lời chúc, vui lòng thử lại.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="guestbook" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="Sổ Lưu Bút"
          title="Gửi Lời Chúc Hạnh Phúc"
          subtitle="Mỗi lời chúc của Quý khách được lưu giữ trọn vẹn như món quà tinh thần đồng hành cùng Đờ Dư & Kim Thư."
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Wish Form with Gemini AI Composer */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            noValidate
            className="wedding-card space-y-4 p-6 sm:p-8 lg:col-span-5"
          >
            <h3 className="font-display text-2xl font-semibold text-[#2A221B]">
              Viết lời chúc của bạn
            </h3>

            <div>
              <label
                htmlFor="gb-author"
                className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
              >
                Tên của bạn *
              </label>
              <input
                id="gb-author"
                type="text"
                maxLength={80}
                value={author}
                onChange={(e) => {
                  setAuthor(e.target.value);
                  if (errors.author) {
                    setErrors((prev) => ({ ...prev, author: "" }));
                  }
                }}
                placeholder="Ví dụ: Trần Quốc Bảo"
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#2A221B] outline-none focus:border-[#8A6533] focus:bg-white"
              />
              {errors.author && (
                <p className="mt-1 text-xs text-[#9E2A2B]">{errors.author}</p>
              )}
            </div>

            {/* <div>
              <label
                htmlFor="gb-relation"
                className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
              >
                Mối quan hệ (tùy chọn)
              </label>
              <input
                id="gb-relation"
                type="text"
                maxLength={80}
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Ví dụ: Bạn đại học, Đồng nghiệp..."
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#2A221B] outline-none focus:border-[#8A6533] focus:bg-white"
              />
            </div> */}

            {/* AI Wish Composer Block */}
            {/* <div className="rounded-xl border border-[#E5DAC9] bg-[#F6F0E6] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#8A6533] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Trợ lý AI soạn lời chúc
                </span>
              </div>

              <div
                className="mt-2.5 flex flex-wrap gap-1.5"
                role="group"
                aria-label="Chọn phong cách lời chúc"
              >
                {WISH_TONES.map((tone) => (
                  <button
                    key={tone.id}
                    type="button"
                    onClick={() => setAiTone(tone.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      aiTone === tone.id
                        ? "border-[#2A221B] bg-[#2A221B] text-[#FAF7F2]"
                        : "border-[#D8CBB8] bg-white text-[#574C42] hover:border-[#8A6533]"
                    }`}
                  >
                    {tone.label}
                  </button>
                ))}
              </div>

              <div className="mt-2.5">
                <label htmlFor="gb-ai-keywords" className="sr-only">
                  Gợi ý thêm cho AI (tùy chọn)
                </label>
                <input
                  id="gb-ai-keywords"
                  type="text"
                  maxLength={160}
                  value={aiKeywords}
                  onChange={(e) => setAiKeywords(e.target.value)}
                  placeholder="Ý muốn gửi gắm (vd: chúc sớm có tin vui...)"
                  className="w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-xs text-[#2A221B] outline-none placeholder:text-[#9D8E7E] focus:border-[#8A6533]"
                />
              </div>

              <button
                type="button"
                onClick={handleGenerateAiWish}
                disabled={aiGenerating}
                className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#B08850] bg-white px-3.5 py-2 text-xs font-semibold text-[#8A6533] transition-colors hover:bg-[#FAF7F2] disabled:cursor-wait disabled:opacity-70"
              >
                {aiGenerating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Đang soạn lời chúc AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    AI soạn lời chúc
                  </>
                )}
              </button>

              {aiError && (
                <p
                  role="alert"
                  className="mt-2 text-xs leading-relaxed text-[#9E2A2B]"
                >
                  {aiError}
                </p>
              )}
            </div> */}

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="gb-message"
                  className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
                >
                  Lời chúc *
                </label>
                <span className="text-[11px] tabular-nums text-[#8A7B6D]">
                  {message.length}/500
                </span>
              </div>
              <textarea
                id="gb-message"
                rows={4}
                maxLength={500}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: "" }));
                  }
                }}
                placeholder="Chúc Kim Thư & Đặng Đờ Dư trăm năm hạnh phúc..."
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#2A221B] outline-none focus:border-[#8A6533] focus:bg-white"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[#9E2A2B]">{errors.message}</p>
              )}
            </div>

            {submitError && (
              <p role="alert" className="text-xs text-[#9E2A2B]">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="wedding-btn-primary w-full cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Đang đăng lời chúc...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Gửi lời chúc
                </>
              )}
            </button>
          </motion.form>

          {/* Wishes Feed */}
          <div className="space-y-4 lg:col-span-7" data-testid="guestbook-list">
            {entries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.25),
                }}
                className="wedding-card p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display text-xl font-semibold text-[#2A221B]">
                      {entry.author}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A6533]">
                      <span>{entry.relation}</span>
                      {entry.aiAssisted && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#B08850]">
                          <span aria-hidden="true">·</span>
                          <Sparkles className="h-3 w-3" />
                          Soạn với AI
                        </span>
                      )}
                    </div>
                  </div>
                  <Heart
                    className="h-4 w-4 shrink-0 text-[#B08850]"
                    strokeWidth={1.5}
                  />
                </div>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#574C42]">
                  “{entry.message}”
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
