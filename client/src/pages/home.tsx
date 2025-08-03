import { Mail } from "lucide-react";
import { Link } from "wouter";
import { StoryPanel } from "@/components/story-panel";
import { TopNavigation } from "@/components/top-navigation";
import { GlobalAudioControl } from "@/components/global-audio-control";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export default function Home() {
  const scrollToContact = () => {
    window.open("/contact", "_self");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <TopNavigation />
      <GlobalAudioControl />
      <ThemeToggle />
      
      {/* Skip to Contact Button */}
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-30">
        <Button
          onClick={scrollToContact}
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Mail className="mr-2 h-4 w-4" />
          Skip to Contact
        </Button>
      </div>

      {/* Story Container */}
      <main className="pt-16">
        <StoryPanel />
      </main>
    </div>
  );
}
