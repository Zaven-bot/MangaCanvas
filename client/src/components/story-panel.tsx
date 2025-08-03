import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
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
    <motion.div 
      className="story-panel relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Subtle Navigation Areas */}
      <div 
        className="absolute top-0 bottom-0 left-0 w-1/2 z-10 cursor-pointer"
        onClick={previousPage}
        onMouseEnter={playHover}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {hasPreviousPage && (
          <motion.div 
            className="absolute left-6 top-1/2 transform -translate-y-1/2"
            initial={{ opacity: 0, x: -20 }}
            whileHover={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white/20 dark:bg-black/30 backdrop-blur-sm rounded-full p-2 shadow-lg">
              <ChevronLeft className="text-gray-800 dark:text-white" size={20} />
            </div>
          </motion.div>
        )}
      </div>
      
      <div 
        className="absolute top-0 bottom-0 right-0 w-1/2 z-10 cursor-pointer"
        onClick={nextPage}
        onMouseEnter={playHover}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {hasNextPage && (
          <motion.div 
            className="absolute right-6 top-1/2 transform -translate-y-1/2"
            initial={{ opacity: 0, x: 20 }}
            whileHover={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white/20 dark:bg-black/30 backdrop-blur-sm rounded-full p-2 shadow-lg">
              <ChevronRight className="text-gray-800 dark:text-white" size={20} />
            </div>
          </motion.div>
        )}
      </div>

      {/* Scrapbook Gallery with transition */}
      <motion.div
        key={currentPage}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <ScrapbookGallery currentPage={currentPage} />
      </motion.div>

      {/* Text Overlay */}
      <StoryTextOverlay currentPage={currentPage} />

      {/* Page Progress Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex space-x-2 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
          {Array.from({ length: totalPages }, (_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index + 1 === currentPage ? "bg-white" : "bg-white/40"
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
