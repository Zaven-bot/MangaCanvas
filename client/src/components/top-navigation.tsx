import { Link, useLocation } from "wouter";
import { useStoryNavigation } from "@/hooks/use-story-navigation";

export function TopNavigation() {
  const [location] = useLocation();
  const { currentPage, totalPages } = useStoryNavigation();

  const isStoryPage = location === "/";

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              MangaCanvas
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Story
              </Link>
              <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Blog
              </Link>
              <Link href="/socials" className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Socials
              </Link>
            </div>
          </div>
          
          {isStoryPage && (
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-sm text-gray-600 dark:text-gray-400">
                <span>{currentPage}</span> / <span>{totalPages}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
