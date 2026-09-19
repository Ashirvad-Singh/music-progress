import React from "react";
import { Section, SectionHeader } from "../common/Section";
import { SITE_CONFIG } from "../../config/siteConfig";
import { 
  Award, 
  Mic2, 
  Guitar, 
  Piano, 
  Drum, 
  Sparkles, 
  GraduationCap, 
  HeartHandshake, 
  ArrowRight,
  Music
} from "lucide-react";

interface FacultySectionProps {
  onOpenDemoModal: (programName?: string) => void;
}

interface FacultyMember {
  id: string;
  name: string;
  role: string;
  discipline: string;
  experience: string;
  icon: React.ReactNode;
  bio: string;
  highlights: string[];
}

export const FacultySection: React.FC<FacultySectionProps> = ({ onOpenDemoModal }) => {
  const facultyList: FacultyMember[] = [
    {
      id: "vocals-mentor",
      name: "Senior Vocal Faculty",
      role: "Vocal Pedagogy & Voice Culture Mentor",
      discipline: "Vocals (Hindustani & Contemporary)",
      experience: "10+ Years Teaching",
      icon: <Mic2 className="w-5 h-5 text-[#B39040]" />,
      bio: "Focuses on developing pitch precision, breath modulation, riyaaz discipline, and stage vocal projection across both Indian classical traditions and light Bollywood / Western styles.",
      highlights: ["Voice Culturing & Ear Training", "Sargam, Taans & Breath Dynamics", "Microphone Technique"],
    },
    {
      id: "guitar-mentor",
      name: "Guitar & Strings Faculty",
      role: "Acoustic & Rhythm Guitar Mentor",
      discipline: "Guitar & Fretboard Harmony",
      experience: "12+ Years Teaching",
      icon: <Guitar className="w-5 h-5 text-[#B39040]" />,
      bio: "Guides beginners and hobbyists through clear finger exercises, strumming patterns, fretboard geometry, chord transitions, and expressive fingerstyle solos.",
      highlights: ["Open & Barre Chords Mastery", "Rhythm & Fingerpicking", "Song Repertoire & Jamming"],
    },
    {
      id: "keyboard-mentor",
      name: "Keyboard & Piano Faculty",
      role: "Piano & Western Harmony Instructor",
      discipline: "Keyboard / Piano",
      experience: "9+ Years Teaching",
      icon: <Piano className="w-5 h-5 text-[#B39040]" />,
      bio: "Specializes in developing two-hand coordination, staff notation reading, major/minor chord progressions, and modern pop & classical accompaniment techniques.",
      highlights: ["Two-Hand Independence", "Sight Reading & Chord Theory", "Classical & Film Accompaniment"],
    },
    {
      id: "percussion-mentor",
      name: "Percussion Faculty",
      role: "Rhythm Dynamics & Taals Instructor",
      discipline: "Tabla & Cajon",
      experience: "11+ Years Teaching",
      icon: <Drum className="w-5 h-5 text-[#B39040]" />,
      bio: "Imparts the timeless foundation of Indian rhythmic taals (Teen Taal, Keherwa, Dadra) on Tabla alongside modern acoustic box groove keeping on Cajon.",
      highlights: ["Bols, Thekas & Laya Control", "Acoustic Cajon Beats", "Live Accompaniment Practice"],
    },
  ];

  return (
    <Section id="faculty" background="white" className="border-t border-[#EAE4D9]">
      <SectionHeader
        label="Mentors & Educators"
        title="Meet Our Faculty & Founder"
        description="Learn from accomplished musicians and dedicated teachers who nurture technique, musical sensitivity, and stage confidence at every stage."
      />

      {/* Founder Spotlight Card */}
      <div className="mb-12 rounded-3xl bg-[#FAF8F5] border border-[#EAE4D9] p-6 sm:p-9 md:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B39040]/10 text-[#8E6F27] border border-[#B39040]/25 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Founder & Lead Mentor
              </span>
              <span className="text-xs text-[#7A8190] font-medium font-sans">
                Sector 77 Studio, Noida
              </span>
            </div>

            <div>
              <h3 className="font-brand font-bold text-2xl sm:text-3xl md:text-4xl text-[#141518] tracking-tight">
                {SITE_CONFIG.founder.name}
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#B39040] mt-1 font-sans">
                Founder, Director & Senior Music Mentor
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#4F5562] leading-relaxed font-sans max-w-3xl">
              With deep passion for vocal artistry, acoustic guitar, and musical education, Manoj founded 
              <strong className="text-[#141518] font-semibold"> Music Prowess</strong> to offer learners a nurturing studio environment in Noida. His teaching philosophy unites technical precision with genuine emotional connection, helping students transition smoothly from their very first chords and notes to joyful stage performances.
            </p>

            {/* Founder Pillars Badges */}
            <div className="pt-2 flex flex-wrap gap-2.5 sm:gap-3 text-xs">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#EAE4D9] text-[#343842] font-medium shadow-2xs">
                <Award className="w-3.5 h-3.5 text-[#B39040]" />
                <span>15+ Years Musical Experience</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#EAE4D9] text-[#343842] font-medium shadow-2xs">
                <GraduationCap className="w-3.5 h-3.5 text-[#B39040]" />
                <span>1-on-1 & Group Mentorship</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#EAE4D9] text-[#343842] font-medium shadow-2xs">
                <Music className="w-3.5 h-3.5 text-[#B39040]" />
                <span>Vocals, Guitar & Performance</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center items-start lg:items-end">
            <div className="w-full bg-white rounded-2xl p-6 border border-[#EAE4D9] shadow-2xs space-y-4">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#8E6F27] block">
                  Studio Philosophy
                </span>
                <p className="font-brand italic text-base text-[#141518]">
                  "{SITE_CONFIG.turnPassionText}"
                </p>
              </div>
              <p className="text-xs text-[#666D7A] font-sans leading-relaxed">
                Whether you're introducing your child to rhythm or reviving your childhood passion as an adult, our faculty tailors the guidance to you.
              </p>
              <button
                onClick={() => onOpenDemoModal()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold text-white bg-[#141518] hover:bg-[#2A2C33] active:scale-[0.98] transition-all shadow-xs cursor-pointer"
              >
                <span>Book a Demo Class</span>
                <ArrowRight className="w-4 h-4 text-white/80" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subheading: Faculty Mentors */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h4 className="font-brand font-semibold text-xl text-[#141518] tracking-tight">
            Instrument Faculty Mentors
          </h4>
          <p className="text-xs sm:text-sm text-[#666D7A] font-sans mt-0.5">
            Dedicated instructors across our 5 core learning tracks
          </p>
        </div>
      </div>

      {/* Faculty Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {facultyList.map((member) => (
          <div
            key={member.id}
            className="rounded-2xl bg-[#FAF8F5] border border-[#EAE4D9] p-6 sm:p-7 flex flex-col justify-between hover:border-[#D5CBB9] transition-all duration-200 shadow-2xs"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#EAE4D9] flex items-center justify-center shadow-2xs">
                    {member.icon}
                  </div>
                  <div>
                    <h5 className="font-brand font-semibold text-base sm:text-lg text-[#141518]">
                      {member.name}
                    </h5>
                    <p className="text-xs text-[#B39040] font-medium font-sans">
                      {member.role}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white border border-[#EAE4D9] text-[#4F5562]">
                  {member.experience}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#525763] font-sans leading-relaxed mb-4">
                {member.bio}
              </p>

              {/* Key Highlights */}
              <div className="space-y-1.5 pt-3 border-t border-[#EAE4D9]/80 mb-5">
                {member.highlights.map((hl, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#444852] font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B39040]" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-[#7A8190] font-sans">
                {member.discipline}
              </span>
              <button
                onClick={() => onOpenDemoModal(member.discipline.split(" ")[0])}
                className="text-xs font-semibold text-[#141518] hover:text-[#B39040] inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Trial Class</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Trust & Methodology Footer Strip */}
      <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE4D9] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-[#EAE4D9] flex items-center justify-center flex-shrink-0">
            <HeartHandshake className="w-4 h-4 text-[#B39040]" />
          </div>
          <div>
            <h5 className="font-brand font-medium text-sm text-[#141518]">
              Personalized Student Assessment
            </h5>
            <p className="text-xs text-[#666D7A] font-sans">
              Every learner starts with a relaxed evaluation to match them with the right mentor and tailored practice plan.
            </p>
          </div>
        </div>

        <button
          onClick={() => onOpenDemoModal()}
          className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#141518] hover:bg-[#2A2C33] transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
        >
          Book Your Assessment
        </button>
      </div>
    </Section>
  );
};
