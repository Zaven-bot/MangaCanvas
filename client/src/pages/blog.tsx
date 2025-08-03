import { useState } from "react";
import { motion } from "framer-motion";
import { Grid, List, Eye } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import { GlobalAudioControl } from "@/components/global-audio-control";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackgroundMusic } from "@/components/background-music";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAudio } from "@/context/audio-context";

const blogPosts = [
  {
    id: 1,
    title: "Character Design Process",
    excerpt: "Exploring the creative journey behind developing memorable manga characters and bringing them to life through visual storytelling.",
    date: "March 15, 2024",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Finding Inspiration in Nature",
    excerpt: "How traditional Japanese landscapes influence modern manga storytelling and create atmospheric depth in visual narratives.",
    date: "March 10, 2024",
    image: "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Digital vs Traditional Art",
    excerpt: "Comparing workflows and techniques between digital and traditional manga creation, exploring the benefits of each approach.",
    date: "March 5, 2024",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "Storytelling Through Panels",
    excerpt: "The art of visual flow and pacing in manga, understanding how panel layouts affect reader engagement and emotional impact.",
    date: "February 28, 2024",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    readTime: "7 min read"
  },
  {
    id: 5,
    title: "Color Theory in Manga",
    excerpt: "Understanding how color choices can enhance mood, character development, and narrative flow in modern manga illustration.",
    date: "February 20, 2024",
    image: "https://images.unsplash.com/photo-1551715090-4e7e4d6ec7d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    readTime: "8 min read"
  },
  {
    id: 6,
    title: "Building Compelling Worlds",
    excerpt: "Techniques for creating immersive manga worlds that feel authentic and draw readers deeper into the story experience.",
    date: "February 15, 2024",
    image: "https://images.unsplash.com/photo-1551720649-b4db3ce7cbf4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    readTime: "9 min read"
  }
];

export default function Blog() {
  const [viewMode, setViewMode] = useState<"gallery" | "list">("gallery");
  const { playHover } = useAudio();

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { 
      y: -8, 
      rotateY: 2,
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  };

  const listVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: { 
      x: 8,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
      {/* Subtle manga-inspired background pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <TopNavigation />
      <GlobalAudioControl />
      <ThemeToggle />
      <BackgroundMusic isPlaying={true} volume={0.2} />
      
      <section className="pt-24 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Blog & Creative Journey
            </motion.h1>
            <motion.p 
              className="text-lg text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Insights into manga creation, digital art, and storytelling
            </motion.p>
          </div>

          {/* View Toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-1 flex">
              <Button
                variant={viewMode === "gallery" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("gallery")}
                onMouseEnter={playHover}
                className="rounded-full px-4 py-2"
              >
                <Grid className="w-4 h-4 mr-2" />
                Gallery
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                onMouseEnter={playHover}
                className="rounded-full px-4 py-2"
              >
                <List className="w-4 h-4 mr-2" />
                List
              </Button>
            </div>
          </div>
          
          {/* Gallery View */}
          {viewMode === "gallery" && (
            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.1 }}
            >
              {blogPosts.map((post) => (
                <motion.div
                  key={post.id}
                  variants={cardVariants}
                  whileHover="hover"
                  onMouseEnter={playHover}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
                    <div className="relative overflow-hidden">
                      <img 
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                        {post.readTime}
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500 dark:text-gray-500">
                          {post.date}
                        </span>
                        <Button 
                          variant="link" 
                          className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 p-0 group"
                          onMouseEnter={playHover}
                        >
                          Read More
                          <Eye className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* List View */}
          {viewMode === "list" && (
            <motion.div 
              className="space-y-6"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.1 }}
            >
              {blogPosts.map((post) => (
                <motion.div
                  key={post.id}
                  variants={listVariants}
                  whileHover="hover"
                  onMouseEnter={playHover}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 relative overflow-hidden">
                        <img 
                          src={post.image}
                          alt={post.title}
                          className="w-full h-48 md:h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                        <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                          {post.readTime}
                        </div>
                      </div>
                      <CardContent className="md:w-2/3 p-6 flex flex-col justify-between">
                        <div>
                          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 mb-4">
                            {post.excerpt}
                          </p>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500 dark:text-gray-500">
                            {post.date}
                          </span>
                          <Button 
                            variant="outline" 
                            className="hover:bg-indigo-50 dark:hover:bg-indigo-900/20 group"
                            onMouseEnter={playHover}
                          >
                            Read More
                            <Eye className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
