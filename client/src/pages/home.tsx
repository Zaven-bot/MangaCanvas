import { Mail } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { StoryPanel } from "@/components/story-panel";
import { TopNavigation } from "@/components/top-navigation";
import { GlobalAudioControl } from "@/components/global-audio-control";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackgroundMusic } from "@/components/background-music";
import { Button } from "@/components/ui/button";

export default function Home() {
  const scrollToContact = () => {
    window.open("/contact", "_self");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
      {/* Subtle manga-inspired background */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"
          animate={{
            background: [
              "linear-gradient(45deg, #6366f1, #8b5cf6, #ec4899)",
              "linear-gradient(135deg, #8b5cf6, #ec4899, #f59e0b)",
              "linear-gradient(225deg, #ec4899, #f59e0b, #6366f1)",
              "linear-gradient(315deg, #f59e0b, #6366f1, #8b5cf6)"
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <TopNavigation />
      <GlobalAudioControl />
      <ThemeToggle />
      <BackgroundMusic isPlaying={true} volume={0.25} />
      
      {/* Skip to Contact Button - Less Obtrusive */}
      <motion.div 
        className="fixed top-20 right-6 z-30"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
      >
        <Button
          onClick={scrollToContact}
          variant="outline"
          size="sm"
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-pink-50 dark:hover:bg-pink-900/20 hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-300 shadow-lg"
        >
          <Mail className="mr-2 h-3 w-3" />
          Contact
        </Button>
      </motion.div>

      {/* Story Container */}
      <main className="pt-16 relative">
        <StoryPanel />
      </main>
    </div>
  );
}
