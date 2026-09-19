import React, { useState, useEffect } from "react";
import { SITE_CONFIG } from "../../config/siteConfig";
import { X, MessageCircle } from "lucide-react";

interface DemoBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCourse?: string;
}

export const DemoBookingModal: React.FC<DemoBookingModalProps> = ({
  isOpen,
  onClose,
  initialCourse,
}) => {
  const [name, setName] = useState("");
  const [instrument, setInstrument] = useState(initialCourse || "Guitar");
  const [classFormat, setClassFormat] = useState("1-on-1 Mentorship");
  const [level, setLevel] = useState("Beginner");
  const [preferredDay, setPreferredDay] = useState("Weekend");
  const [preferredTime, setPreferredTime] = useState("Evening (4 PM – 8 PM)");

  useEffect(() => {
    if (initialCourse) {
      setInstrument(initialCourse);
    }
  }, [initialCourse]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = `Hello Music Prowess Team!
I would like to book a Free Demo Class with your faculty:
• Name: ${name.trim() || "Student"}
• Instrument: ${instrument}
• Format: ${classFormat}
• Level: ${level}
• Preferred Day: ${preferredDay}
• Preferred Time: ${preferredTime}
• Studio: C 902, Prateek Wisteria, Sector 77, Noida

Please let me know the available trial slot. Thank you!`;

    const encoded = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encoded}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      id="demo-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="demo-booking-modal"
        className="relative w-full max-w-md bg-[#FAF8F5] rounded-2xl p-6 sm:p-7 shadow-xl border border-[#EAE4D9]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#EAE4D9]">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B39040] block mb-1">
              Trial Session
            </span>
            <h3 className="font-brand font-semibold text-xl text-[#141518]">
              Book Your Free Demo Class
            </h3>
            <p className="text-xs text-[#666D7A] mt-0.5 font-sans">
              Music Prowess • C 902, Prateek Wisteria, Sector 77
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#666D7A] hover:text-[#141518] hover:bg-[#EAE4D9]/50 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ananya Roy"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4D9] bg-white text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                Instrument
              </label>
              <select
                value={instrument}
                onChange={(e) => setInstrument(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EAE4D9] bg-white text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
              >
                {SITE_CONFIG.programs.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                Class Format
              </label>
              <select
                value={classFormat}
                onChange={(e) => setClassFormat(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EAE4D9] bg-white text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
              >
                <option value="1-on-1 Mentorship">1-on-1 Mentorship</option>
                <option value="Group Class">Group Class</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                Level
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EAE4D9] bg-white text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Child / Young Learner">Child / Student</option>
                <option value="Hobbyist">Hobbyist</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                Day
              </label>
              <select
                value={preferredDay}
                onChange={(e) => setPreferredDay(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#EAE4D9] bg-white text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
              >
                <option value="Weekend">Weekend</option>
                <option value="Weekday">Weekday</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
              Preferred Time
            </label>
            <select
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#EAE4D9] bg-white text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
            >
              <option value="Evening (4 PM – 8 PM)">Evening (4 PM – 8 PM)</option>
              <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
              <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
            </select>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#141518] hover:bg-[#2A2C33] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Confirm Demo via WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
