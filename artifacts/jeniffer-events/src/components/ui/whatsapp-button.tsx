import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/256756614206"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="font-medium hidden sm:inline">Chat with us</span>
    </a>
  );
}
