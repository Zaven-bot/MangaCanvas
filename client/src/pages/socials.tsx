import { Instagram, Twitter, Youtube, MessageCircle } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import { GlobalAudioControl } from "@/components/global-audio-control";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <TopNavigation />
      <GlobalAudioControl />
      <ThemeToggle />
      
      <section className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Connect & Follow
          </h1>
          
          <div className="grid md:grid-cols-2 gap-8">
            {socialPlatforms.map((platform) => {
              const IconComponent = platform.icon;
              return (
                <Card key={platform.name} className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl ${platform.hoverColor} transition-all duration-300`}>
                  <CardContent className="p-8 text-center">
                    <div className={`w-16 h-16 ${platform.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="text-white text-2xl" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {platform.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {platform.description}
                    </p>
                    <Button className={`${platform.color} hover:opacity-90 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300`}>
                      {platform.handle}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
