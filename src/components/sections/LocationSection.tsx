import React from "react";
import { Section, SectionHeader } from "../common/Section";
import { SITE_CONFIG } from "../../config/siteConfig";
import { 
  MapPin, 
  Phone, 
  Clock, 
  ExternalLink, 
  Navigation, 
  MessageCircle, 
  CreditCard 
} from "lucide-react";

interface LocationSectionProps {
  onOpenVisitingCard: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({
  onOpenVisitingCard,
}) => {
  return (
    <Section id="contact" background="default">
      <SectionHeader
        label="Studio Location"
        title="Visit Music Prowess"
        description="Centrally located in Sector 77, Noida at Prateek Wisteria, easily accessible from Sector 76 and Sector 50 Metro Stations."
      />

      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#EAE4D9] shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#EAE4D9] text-[#B39040] flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#B39040] block mb-1">
                  Studio Address
                </span>
                <p className="font-brand font-semibold text-lg text-[#141518]">
                  {SITE_CONFIG.location.apartment}
                </p>
                <p className="text-sm text-[#666D7A] mt-0.5 font-sans">
                  {SITE_CONFIG.location.sector}, {SITE_CONFIG.location.city}, {SITE_CONFIG.location.state} – {SITE_CONFIG.location.pincode}
                </p>
                <p className="text-xs text-[#8A91A0] mt-1 font-sans">
                  Adjacent to Sector 76 & Sector 50 Aqua Line Metro
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#EAE4D9] text-[#B39040] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#B39040] block mb-1">
                  Direct Line & WhatsApp
                </span>
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-brand font-semibold text-lg text-[#141518] hover:text-[#B39040] transition-colors inline-block"
                >
                  {SITE_CONFIG.contact.phoneDisplay} (Primary)
                </a>
                <a
                  href={`tel:${SITE_CONFIG.contact.secondaryPhoneRaw}`}
                  className="block text-sm font-medium text-[#141518] hover:text-[#B39040] transition-colors mt-1"
                >
                  {SITE_CONFIG.contact.secondaryPhone} (Secondary)
                </a>
                <p className="text-xs text-[#666D7A] mt-0.5 font-sans">
                  Direct contact with Founder & Lead Mentor Manoj Punj
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#EAE4D9] text-[#B39040] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#B39040] block mb-1">
                  Studio Schedule
                </span>
                <p className="font-semibold text-sm text-[#141518]">
                  {SITE_CONFIG.location.operatingHours}
                </p>
                <p className="text-xs text-[#666D7A] mt-0.5 font-sans">
                  Flexible slots available across morning, afternoon & evening
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.location.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#141518] hover:bg-[#2A2C33] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>

              <button
                onClick={onOpenVisitingCard}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#141518] bg-[#FAF8F5] border border-[#D5CBB9] hover:bg-[#F3EFE8] transition-colors cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#B39040]" />
                <span>Digital Visiting Card</span>
              </button>
            </div>
          </div>

          {/* Right Map Card */}
          <div className="lg:col-span-6 bg-[#FAF8F5] rounded-xl p-5 border border-[#EAE4D9] flex flex-col justify-between">
            <div className="rounded-lg overflow-hidden border border-[#EAE4D9] aspect-[16/10] bg-white relative">
              <iframe
                title="Music Prowess Prateek Wisteria Sector 77 Noida Location"
                src="https://maps.google.com/maps?q=Prateek+Wisteria+Sector+77+Noida&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#666D7A]">
              <span>Sector 77, Noida, Uttar Pradesh</span>
              <a
                href={SITE_CONFIG.location.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#141518] font-medium hover:text-[#B39040]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
