import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { db, handleFirestoreError, OperationType } from "../lib/firebase";
import { RsvpPayload, validateRsvp } from "../utils/validation";
import { SectionHeading } from "./SectionHeading";

interface RSVPProps {
  onToast: (message: string) => void;
}

const INITIAL_FORM: RsvpPayload = {
  fullName: "",
  contact: "",
  attending: "yes",
  guestCount: 1,
  side: "both",
  dietaryNote: "",
  message: "",
};

export function RSVP({ onToast }: RSVPProps) {
  const [form, setForm] = useState<RsvpPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<RsvpPayload | null>(
    null,
  );
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateRsvp(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const rsvpId = `rsvp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const normalizedPayload: RsvpPayload = {
      fullName: form.fullName.trim().slice(0, 100),
      contact: form.contact.trim().slice(0, 120),
      attending: form.attending === "no" ? "no" : "yes",
      guestCount:
        form.attending === "no"
          ? 0
          : Math.min(10, Math.max(1, Math.trunc(Number(form.guestCount) || 1))),
      side: form.side === "bride" || form.side === "groom" ? form.side : "both",
      dietaryNote: (form.dietaryNote || "").trim().slice(0, 200),
      message: (form.message || "").trim().slice(0, 500),
    };

    try {
      await setDoc(doc(db, "rsvps", rsvpId), {
        ...normalizedPayload,
        createdAt: serverTimestamp(),
      });

      setSubmittedRecord(normalizedPayload);
      onToast("Đã ghi nhận xác nhận tham dự của bạn!");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, `rsvps/${rsvpId}`);
      } catch {
        setServerError(
          "Không thể gửi xác nhận lên hệ thống lúc này, vui lòng thử lại.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="bg-[#F3EDE3] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          kicker="Phúc Đáp Lời Mời"
          title="Xác Nhận Tham Dự"
          subtitle="Xin Quý khách vui lòng phản hồi trước ngày 10.12.2026 để hai bên gia đình thuận tiện sắp xếp đón tiếp chu đáo nhất."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="wedding-card mt-12 p-6 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {submittedRecord ? (
              <motion.div
                key="rsvp-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="py-6 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EDE3] text-[#8A6533]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display mt-4 text-3xl font-semibold text-[#2A221B]">
                  Cảm Ơn {submittedRecord.fullName}!
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6C5F53]">
                  {submittedRecord.attending === "yes"
                    ? `Chúng mình đã ghi nhận bạn sẽ tham dự cùng ${submittedRecord.guestCount} khách. Rất hân hạnh được đón tiếp bạn trong ngày trọng đại!`
                    : "Dù bạn không thể thu xếp tham dự trực tiếp, Đờ Dư & Kim Thư vẫn vô cùng trân trọng tình cảm và lời chúc của bạn."}
                </p>

                <div className="mx-auto mt-6 max-w-sm rounded-lg border border-[#E5DAC9] bg-[#FAF7F2] px-4 py-3 text-xs text-[#6C5F53]">
                  <p>
                    <strong className="text-[#2A221B]">Liên hệ:</strong>{" "}
                    {submittedRecord.contact}
                  </p>
                  {submittedRecord.dietaryNote && (
                    <p className="mt-1">
                      <strong className="text-[#2A221B]">
                        Lưu ý thực đơn:
                      </strong>{" "}
                      {submittedRecord.dietaryNote}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="wedding-btn-outline mt-7 cursor-pointer"
                >
                  Cập nhật hoặc gửi phản hồi khác
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rsvp-fullName"
                      className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
                    >
                      Họ và tên *
                    </label>
                    <input
                      id="rsvp-fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: "" }));
                        }
                      }}
                      placeholder="Ví dụ: Nguyễn Thảo Vy"
                      className="mt-2 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2A221B] transition-colors outline-none placeholder:text-[#9D8E7E] focus:border-[#8A6533] focus:bg-white"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-contact"
                      className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
                    >
                      Số điện thoại hoặc Email *
                    </label>
                    <input
                      id="rsvp-contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => {
                        setForm({ ...form, contact: e.target.value });
                        if (errors.contact) {
                          setErrors((prev) => ({ ...prev, contact: "" }));
                        }
                      }}
                      placeholder="0901 234 567 hoặc email@..."
                      className="mt-2 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2A221B] transition-colors outline-none placeholder:text-[#9D8E7E] focus:border-[#8A6533] focus:bg-white"
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <span className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase">
                      Trạng thái tham dự
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, attending: "yes" })}
                        className={`cursor-pointer rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${
                          form.attending === "yes"
                            ? "border-[#2A221B] bg-[#2A221B] text-[#FAF7F2]"
                            : "border-[#D8CBB8] bg-[#FAF7F2] text-[#6C5F53] hover:border-[#8A6533]"
                        }`}
                      >
                        Sẽ tham dự
                      </button>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, attending: "no" })}
                        className={`cursor-pointer rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${
                          form.attending === "no"
                            ? "border-[#2A221B] bg-[#2A221B] text-[#FAF7F2]"
                            : "border-[#D8CBB8] bg-[#FAF7F2] text-[#6C5F53] hover:border-[#8A6533]"
                        }`}
                      >
                        Bận vắng mặt
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-guestCount"
                      className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
                    >
                      Số lượng khách
                    </label>
                    <select
                      id="rsvp-guestCount"
                      disabled={form.attending === "no"}
                      value={form.guestCount}
                      onChange={(e) => {
                        setForm({
                          ...form,
                          guestCount: Number(e.target.value),
                        });
                        if (errors.guestCount) {
                          setErrors((prev) => ({ ...prev, guestCount: "" }));
                        }
                      }}
                      className="mt-2 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2A221B] transition-colors outline-none focus:border-[#8A6533] focus:bg-white disabled:opacity-50"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} khách
                        </option>
                      ))}
                    </select>
                    {errors.guestCount && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">
                        {errors.guestCount}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-side"
                      className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
                    >
                      Khách mời của
                    </label>
                    <select
                      id="rsvp-side"
                      value={form.side}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          side: e.target.value as RsvpPayload["side"],
                        })
                      }
                      className="mt-2 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2A221B] transition-colors outline-none focus:border-[#8A6533] focus:bg-white"
                    >
                      <option value="both">
                        Cả hai bên gia đình (19 &amp; 20/12)
                      </option>
                      <option value="bride">
                        Nhà Gái (Võ Nguyễn Kim Thư · 19/12)
                      </option>
                      <option value="groom">
                        Nhà Trai (Đặng Đờ Dư · 20/12)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-dietary"
                    className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
                  >
                    Lưu ý thực đơn (nếu có)
                  </label>
                  <input
                    id="rsvp-dietary"
                    type="text"
                    value={form.dietaryNote}
                    onChange={(e) =>
                      setForm({ ...form, dietaryNote: e.target.value })
                    }
                    placeholder="Ví dụ: Ăn chay, dị ứng hải sản, ghế trẻ em..."
                    className="mt-2 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2A221B] transition-colors outline-none placeholder:text-[#9D8E7E] focus:border-[#8A6533] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block text-xs font-medium tracking-wider text-[#2A221B] uppercase"
                  >
                    Lời nhắn gửi cô dâu chú rể
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Gửi đôi lời nhắn nhủ thân thương..."
                    className="mt-2 w-full rounded-lg border border-[#D8CBB8] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2A221B] transition-colors outline-none placeholder:text-[#9D8E7E] focus:border-[#8A6533] focus:bg-white"
                  />
                </div>

                {serverError && (
                  <p role="alert" className="text-xs text-[#9E2A2B]">
                    {serverError}
                  </p>
                )}

                <div className="pt-2 text-center">
                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={submitting}
                    className="wedding-btn-primary w-full cursor-pointer sm:w-auto sm:min-w-[220px]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Đang gửi phản hồi...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Gửi xác nhận tham dự
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
