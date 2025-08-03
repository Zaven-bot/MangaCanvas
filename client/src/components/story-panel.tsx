import { ChevronLeft, ChevronRight } from "lucide-react";
import { ScrapbookGallery } from "./scrapbook-gallery";
import { StoryTextOverlay } from "./text-overlay";
import { useStoryNavigation } from "@/hooks/use-story-navigation";
import { useAudio } from "@/context/audio-context";

export function StoryPanel() {
  const { currentPage, totalPages, nextPage, previousPage, hasPreviousPage, hasNextPage } = useStoryNavigation();
  const { playHover } = useAudio();

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    (e.currentTarget as HTMLElement).dataset.touchStartX = touch.clientX.toString();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touch = e.changedTouches[0];
    const startX = parseInt((e.currentTarget as HTMLElement).dataset.touchStartX || "0");
    const endX = touch.clientX;
    const diff = startX - endX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && hasNextPage) {
        nextPage();
      } else if (diff < 0 && hasPreviousPage) {
        previousPage();
      }
    }
  };

  return (
    <div className="story-panel relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Navigation Areas */}
      <div 
        className="navigation-area nav-left"
        onClick={previousPage}
        onMouseEnter={playHover}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {hasPreviousPage && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="bg-black/30 rounded-full p-3">
              <ChevronLeft className="text-white text-2xl" />
            </div>
          </div>
        )}
      </div>
      
      <div 
        className="navigation-area nav-right"
        onClick={nextPage}
        onMouseEnter={playHover}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {hasNextPage && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="bg-black/30 rounded-full p-3">
              <ChevronRight className="text-white text-2xl" />
            </div>
          </div>
        )}
      </div>

      {/* Scrapbook Gallery */}
      <ScrapbookGallery currentPage={currentPage} />

      {/* Text Overlay */}
      <StoryTextOverlay currentPage={currentPage} />

      {/* Page Progress Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          {Array.from({ length: totalPages }, (_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index + 1 === currentPage ? "bg-white" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
