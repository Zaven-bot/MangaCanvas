import { Link, useLocation } from "wouter";
import { useStoryNavigation } from "@/hooks/use-story-navigation";

export function TopNavigation() {
  const [location] = useLocation();
  const { currentPage, totalPages } = useStoryNavigation();

  const isStoryPage = location === "/";
  
  const navItems = [
    { href: "/", label: "Home", isActive: location === "/" },
    { href: "/", label: "Story", isActive: location === "/" },
    { href: "/blog", label: "Blog", isActive: location === "/blog" },
    { href: "/socials", label: "Socials", isActive: location === "/socials" },
    { href: "/contact", label: "Contact", isActive: location === "/contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              MangaCanvas
            </Link>
            <div className="hidden md:flex space-x-6">
              {navItems.slice(1).map((item) => (
                <Link 
                  key={item.href + item.label}
                  href={item.href} 
                  className={`text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative ${
                    item.isActive ? 'text-indigo-600 dark:text-indigo-400' : ''
                  }`}
                >
                  {item.label}
                  {item.isActive && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-full"></div>
                  )}
                </Link>
              ))}
            </div>
          </div>
          
          {isStoryPage && (
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                <span className="font-medium">{currentPage}</span> / <span>{totalPages}</span>
              </div>
            </div>
          )}
          
          {/* Mobile Menu Button - Show on smaller screens */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
