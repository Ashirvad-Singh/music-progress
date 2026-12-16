import React from "react";
import { SITE_CONFIG } from "../../config/siteConfig";
import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppProps {
  onOpenDemoModal?: (programName?: string) => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = () => {
  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-5 right-5 z-40"
    >
      <a
        href={SITE_CONFIG.whatsappLinks.generalEnquiry}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 px-3.5 py-3 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-[0_4px_16px_rgba(37,211,102,0.3)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.4)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
        title={`Chat on WhatsApp with Manoj Sir (${SITE_CONFIG.contact.phoneDisplay})`}
      >
        <MessageCircle className="w-5 h-5 flex-shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-wide transition-all duration-300 group-hover:max-w-xs">
          WhatsApp Us
        </span>
      </a>
    </aside>
  );
};
