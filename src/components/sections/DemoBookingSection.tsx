import React, { useState } from "react";
import { Section, SectionHeader } from "../common/Section";
import { SITE_CONFIG } from "../../config/siteConfig";
import { CheckCircle2, Phone, MapPin, MessageCircle, ArrowRight } from "lucide-react";

interface DemoBookingSectionProps {
  onOpenVisitingCard?: () => void;
}

export const DemoBookingSection: React.FC<DemoBookingSectionProps> = () => {
  const [name, setName] = useState("");
  const [instrument, setInstrument] = useState("Guitar");
  const [classFormat, setClassFormat] = useState("1-on-1 Mentorship");
  const [level, setLevel] = useState("Beginner");
  const [dayPreference, setDayPreference] = useState("Weekend");
  const [timePreference, setTimePreference] = useState("Evening (4 PM – 8 PM)");

  const handleBookViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello Music Prowess Team!
I would like to book a Free Demo Class with your faculty:
- Name: ${name.trim() || "Student"}
- Instrument: ${instrument}
- Format: ${classFormat}
- Level: ${level}
- Preferred Day: ${dayPreference}
- Preferred Timing: ${timePreference}
- Studio: C 902, Prateek Wisteria, Sector 77, Noida

Please let me know the available trial slot. Thank you!`;

    const url = `https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const benefits = [
    "Personalized trial session conducted by our experienced faculty",
    "Studio instruments provided — no need to bring your own",
    "Tailored curriculum consultation based on your musical goals",
    "Both Western and Indian classical repertoire options",
    "No obligations — experience the space and acoustic setup first",
  ];

  return (
    <Section id="demo" background="white">
      <SectionHeader
        label="Trial Session"
        title="Book Your Demo Class"
        description="Take the first step in your musical journey. Visit our Sector 77 studio and explore your chosen instrument hands-on."
      />

      <div className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-10 border border-[#EAE4D9] shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: What to Expect */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B39040]">
                Complimentary 1-on-1 Evaluation
              </span>
              <h3 className="font-brand font-semibold text-2xl sm:text-3xl text-[#141518] tracking-tight">
                Experience the Music Prowess Way
              </h3>
              <p className="text-sm text-[#666D7A] leading-relaxed font-sans">
                Our free demo allows you or your child to spend 30 minutes in our studio, try out the instrument, and get a realistic roadmap for learning and performing.
              </p>
            </div>

            <div className="space-y-3">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B39040] flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#4F5562] font-sans">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-[#666D7A] border-t border-[#EAE4D9] pt-5">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#B39040]" />
                <span className="font-medium text-[#141518]">
                  {SITE_CONFIG.contact.phoneDisplay} (Primary) · {SITE_CONFIG.contact.secondaryPhone} (Secondary)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B39040]" />
                <span>Sector 77, Noida</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Minimal Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-[#EAE4D9] shadow-xs">
            <h4 className="font-brand font-semibold text-lg text-[#141518] mb-1">
              Select Your Preferred Slot
            </h4>
            <p className="text-xs text-[#666D7A] mb-5 font-sans">
              Instant WhatsApp slot confirmation with our faculty team.
            </p>

            <form onSubmit={handleBookViaWhatsApp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                  Your Name / Student's Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4D9] bg-[#FAF8F5] text-sm text-[#141518] placeholder:text-[#9EA5B2] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                    Instrument
                  </label>
                  <select
                    value={instrument}
                    onChange={(e) => setInstrument(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4D9] bg-[#FAF8F5] text-sm text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
                  >
                    <option value="Guitar">Guitar</option>
                    <option value="Vocals">Vocals</option>
                    <option value="Keyboard">Keyboard / Piano</option>
                    <option value="Tabla">Tabla</option>
                    <option value="Cajon">Cajon</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                    Class Format
                  </label>
                  <select
                    value={classFormat}
                    onChange={(e) => setClassFormat(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4D9] bg-[#FAF8F5] text-sm text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
                  >
                    <option value="1-on-1 Mentorship">1-on-1 Mentorship (Private)</option>
                    <option value="Group Class">Group Class (Interactive)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                    Experience Level
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4D9] bg-[#FAF8F5] text-sm text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
                  >
                    <option value="Complete Beginner">Complete Beginner</option>
                    <option value="Intermediate">Some Basics / Intermediate</option>
                    <option value="Returning Hobbyist">Returning Hobbyist</option>
                    <option value="Child / Young Learner">Child / Young Learner</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                    Day Preference
                  </label>
                  <select
                    value={dayPreference}
                    onChange={(e) => setDayPreference(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4D9] bg-[#FAF8F5] text-sm text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
                  >
                    <option value="Weekend (Sat / Sun)">Weekend (Sat / Sun)</option>
                    <option value="Weekday (Mon – Fri)">Weekday (Mon – Fri)</option>
                    <option value="Any Day">Flexible / Any Day</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#444852] mb-1.5">
                  Time Window
                </label>
                <select
                  value={timePreference}
                  onChange={(e) => setTimePreference(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4D9] bg-[#FAF8F5] text-sm text-[#141518] focus:outline-none focus:ring-2 focus:ring-[#B39040]/50"
                >
                  <option value="Evening (4 PM – 8 PM)">Evening (4 PM – 8 PM)</option>
                  <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
                  <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#141518] hover:bg-[#2A2C33] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Confirm Demo on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
};
