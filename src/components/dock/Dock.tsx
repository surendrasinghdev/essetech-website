import { BackToTop } from "./BackToTop";
import { ChatWidget } from "./ChatWidget";

/** Floating corner controls: back-to-top above the chat launcher. */
export default function Dock() {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <div className="mr-1"><BackToTop /></div>
      <div className="relative"><ChatWidget /></div>
    </div>
  );
}
