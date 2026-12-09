import { useEffect, useState } from "react";
import { WA_DEFAULT } from "../data/site";
import { WhatsAppIcon } from "./icons";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={WA_DEFAULT}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className={`group fixed bottom-5 right-5 z-[60] flex items-center gap-0 rounded-full bg-whatsapp p-4 text-white shadow-lift transition-all duration-500 hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp sm:bottom-6 sm:right-6 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span aria-hidden className="animate-wa-ping absolute inset-0 rounded-full bg-whatsapp" />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-extrabold transition-all duration-500 group-hover:ml-2.5 group-hover:max-w-[11rem]">
        Agendar consulta
      </span>
    </a>
  );
}
