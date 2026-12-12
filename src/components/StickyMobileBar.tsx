import { Phone, MessageSquare } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenConsult: () => void;
}

export function StickyMobileBar({ onOpenConsult }: StickyMobileBarProps) {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-[#1A130F]/95 backdrop-blur-sm border-t border-[#463529] px-3 py-2 flex items-center gap-2">
      <a
        href="tel:0971964450"
        className="inline-flex items-center justify-center gap-1.5 h-10 px-3 type-body font-semibold text-white bg-[#241B15] border border-[#463529] rounded-lg whitespace-nowrap shrink-0"
      >
        <Phone className="w-3.5 h-3.5 text-[#D4A853]" />
        <span>Gọi</span>
      </a>
      <a
        href="https://zalo.me/0344989650"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 h-10 px-3 type-body font-semibold text-white bg-[#241B15] border border-[#463529] rounded-lg whitespace-nowrap shrink-0"
      >
        <MessageSquare className="w-3.5 h-3.5 text-[#D4A853]" />
        <span>Zalo</span>
      </a>
      <button
        type="button"
        onClick={onOpenConsult}
        className="flex-1 inline-flex items-center justify-center h-10 px-3 type-body font-semibold text-[#1A130F] bg-[#D4A853] rounded-lg whitespace-nowrap"
      >
        Liên hệ Kiến trúc sư
      </button>
    </div>
  );
}
