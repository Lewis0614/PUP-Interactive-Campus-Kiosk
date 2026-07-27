import { useState } from "react";
import { faqItems } from "../data";
import { HelpCircle, ChevronDown, ChevronUp, BookOpen, MapPin, Sparkles } from "lucide-react";

export default function CampusHelp() {
  const [openFaq, setOpenFaq] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-sm overflow-hidden p-6 space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-serif font-bold text-pup-maroon-dark">Kiosk Help & Frequently Asked Questions</h2>
        <p className="text-neutral-500 text-sm">
          Get guidelines on visitor regulations, admissions schedules, and campus logistics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Quick user guide */}
        <div className="lg:col-span-1 bg-pup-gold-light/40 border border-pup-gold/20 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-pup-maroon-dark">
            <Sparkles className="w-5 h-5 text-pup-gold-dark animate-pulse" />
            <h3 className="font-serif font-bold text-base md:text-lg">Kiosk Quick Guide</h3>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Welcome to the Polytechnic University of the Philippines Campus Kiosk! Designed for visitors, students, and staff to navigate the historic Santa Mesa campus.
          </p>
          <ul className="space-y-2 text-xs text-neutral-700">
            <li className="flex items-start gap-2">
              <span className="font-bold text-pup-maroon">1.</span>
              <span><strong>Hover</strong> over circles on the map to see a quick tooltip preview of each landmark.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-pup-maroon">2.</span>
              <span><strong>Click</strong> any circle to slide-open the beautiful, comprehensive details panel from the right.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-pup-maroon">3.</span>
              <span>Use the <strong>Campus Directory</strong> to find specific offices or registrars, then click <strong>"Pin on Map"</strong> to highlight its building.</span>
            </li>
          </ul>
        </div>

        {/* Right column: Accordion FAQs */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-serif font-semibold text-neutral-800 text-lg flex items-center gap-1.5">
            <BookOpen className="w-4.5 h-4.5 text-pup-maroon" />
            <span>General Campus FAQs</span>
          </h3>

          <div className="space-y-2.5">
            {faqItems.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-neutral-100 rounded-xl overflow-hidden hover:border-neutral-200 shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between p-4 bg-neutral-50/50 hover:bg-pup-gold-light/20 text-left cursor-pointer transition-all duration-150"
                  >
                    <div className="flex items-start gap-2.5">
                      <HelpCircle className="w-4.5 h-4.5 text-pup-maroon mt-0.5 flex-shrink-0" />
                      <span className="font-sans font-semibold text-neutral-800 text-sm">
                        {item.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-neutral-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-neutral-500" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 bg-white border-t border-neutral-100 text-xs text-neutral-600 leading-relaxed text-justify">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
