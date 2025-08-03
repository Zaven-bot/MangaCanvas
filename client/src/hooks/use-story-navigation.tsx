import { useState, useCallback } from "react";
import { useAudio } from "@/context/audio-context";

const TOTAL_PAGES = 10;

export function useStoryNavigation() {
  const [currentPage, setCurrentPage] = useState(1);
  const { playPageFlip } = useAudio();

  const nextPage = useCallback(() => {
    if (currentPage < TOTAL_PAGES) {
      setCurrentPage(prev => prev + 1);
      playPageFlip();
    }
  }, [currentPage, playPageFlip]);

  const previousPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
      playPageFlip();
    }
  }, [currentPage, playPageFlip]);

  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= TOTAL_PAGES && page !== currentPage) {
      setCurrentPage(page);
      playPageFlip();
    }
  }, [currentPage, playPageFlip]);

  return {
    currentPage,
    totalPages: TOTAL_PAGES,
    nextPage,
    previousPage,
    goToPage,
    hasNextPage: currentPage < TOTAL_PAGES,
    hasPreviousPage: currentPage > 1
  };
}
