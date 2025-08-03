import { Instagram, Twitter, Youtube, MessageCircle, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { TopNavigation } from "@/components/top-navigation";
import { GlobalAudioControl } from "@/components/global-audio-control";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackgroundMusic } from "@/components/background-music";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAudio } from "@/context/audio-context";

const socialPlatforms = [
  {
    name: "Instagram",
    description: "Daily sketches and behind-the-scenes content",
    icon: Instagram,
    handle: "@mangacanvas",
    color: "bg-gradient-to-br from-purple-500 to-pink-500",
    hoverColor: "hover:shadow-purple-500/25"
  },
  {
    name: "Twitter",
    description: "Updates, news, and community discussions",
    icon: Twitter,
    handle: "@mangacanvas",
    color: "bg-blue-500",
    hoverColor: "hover:shadow-blue-500/25"
  },
  {
    name: "YouTube",
    description: "Speed art videos and tutorials",
    icon: Youtube,
    handle: "Subscribe",
    color: "bg-red-500",
    hoverColor: "hover:shadow-red-500/25"
  },
  {
    name: "Discord",
    description: "Join the manga artist community",
    icon: MessageCircle,
    handle: "Join Server",
    color: "bg-indigo-500",
    hoverColor: "hover:shadow-indigo-500/25"
  }
];

export default function Socials() {
  const { playHover } = useAudio();

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 },
    hover: { 
      y: -12, 
      scale: 1.05,
      rotateZ: 2,
      transition: { duration: 0.3, type: "spring", stiffness: 300 }
    }
  };

  const iconVariants = {
    hover: { 
      scale: 1.2,
      rotateY: 360,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500"></div>
        <motion.div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 2px, transparent 0)`,
            backgroundSize: '30px 30px'
          }}
          animate={{
            backgroundPosition: ['0px 0px', '30px 30px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <TopNavigation />
      <GlobalAudioControl />
      <ThemeToggle />
      <BackgroundMusic isPlaying={true} volume={0.15} />
      
      <section className="pt-24 pb-16 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Connect & Follow
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Join the community and stay updated with my latest work
            </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
          >
            {socialPlatforms.map((platform, index) => {
              const IconComponent = platform.icon;
              return (
                <motion.div
                  key={platform.name}
                  variants={cardVariants}
                  whileHover="hover"
                  onMouseEnter={playHover}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl ${platform.hoverColor} transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden relative`}>
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-white/5 dark:to-black/10"></div>
                    
                    <CardContent className="p-8 text-center relative">
                      <motion.div 
                        className={`w-20 h-20 ${platform.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}
                        variants={iconVariants}
                        whileHover="hover"
                      >
                        <IconComponent className="text-white" size={32} />
                      </motion.div>
                      
                      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                        {platform.name}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                        {platform.description}
                      </p>
                      
                      <Button 
                        className={`${platform.color} hover:opacity-90 text-white px-8 py-3 rounded-full hover:shadow-xl transition-all duration-300 group relative overflow-hidden`}
                        onMouseEnter={playHover}
                      >
                        <span className="relative z-10 flex items-center">
                          {platform.handle}
                          <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        
                        {/* Button hover effect */}
                        <motion.div
                          className="absolute inset-0 bg-white/20"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.6 }}
                        />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Additional call-to-action */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                🎨 Let's Collaborate!
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Have a project in mind? I'm always excited to work on new creative challenges.
              </p>
              <Button 
                variant="outline" 
                className="hover:bg-indigo-50 dark:hover:bg-indigo-900/20 group"
                onMouseEnter={playHover}
              >
                Get In Touch
                <motion.div 
                  className="ml-2"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.div>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
