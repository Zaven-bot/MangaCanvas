import { DialogueBox } from "./dialogue-box";

interface TextOverlayProps {
  title: string;
  content: string;
  position?: "bottom" | "center";
}

const storyContent: Record<number, { character: string; title: string; content: string }> = {
  1: {
    character: "Ian",
    title: "Welcome!",
    content: "Hi! I'm Ian, a creative developer passionate about manga and interactive storytelling. I've worked on 50+ projects, mastered 12+ technologies, and love bringing stories to life through code. Ready to explore my journey?"
  },
  2: {
    character: "Narrator",
    title: "Chapter 1: The Awakening",
    content: "In the ancient lands where cherry blossoms dance with the wind, a young warrior discovers the power that has been dormant within. The temple bells echo across the mountains, calling forth a destiny that will reshape the very fabric of reality."
  },
  3: {
    character: "Kira",
    title: "The Journey Begins",
    content: "With newfound purpose burning in my heart, I set forth on a path fraught with danger and wonder. The mountain passes test both body and spirit, while ancient guardians watch from the shadows."
  },
  4: {
    character: "Master Ryu",
    title: "Ancient Wisdom",
    content: "Young one, the power you seek has always been within you. But true strength comes not from force alone, but from understanding the delicate balance between light and shadow."
  },
  5: {
    character: "Kira",
    title: "Trials of Fire",
    content: "The first great trial arrives like thunder across the sky. Enemies emerge from the depths of forgotten realms, their power immense and their intentions dark. I must learn to harness my abilities or risk losing everything."
  },
  6: {
    character: "Shadow Lord",
    title: "The Truth Revealed",
    content: "You think you understand power, child? The ancient temple holds secrets that will shatter your reality. The destiny you seek may not be the one you desire."
  },
  7: {
    character: "Kira",
    title: "Training Arc",
    content: "Under Master Ryu's guidance, I push beyond my limits. Each day brings new understanding of the mystical arts. The bond between teacher and student grows stronger with every lesson."
  },
  8: {
    character: "Kira",
    title: "Final Confrontation",
    content: "The moment of truth has arrived. With my friends beside me and my training complete, I face the Shadow Lord. This battle will determine the fate of both our worlds."
  },
  9: {
    character: "Narrator",
    title: "World Transformed",
    content: "As the dust settles, a new era begins. The lessons learned, the friendships forged, and the power mastered all serve to create something greater than what came before."
  },
  10: {
    character: "Ian",
    title: "Thank You!",
    content: "And that concludes my interactive manga portfolio! I hope you enjoyed this journey through storytelling and technology. Ready to work together on your next project? Let's connect!"
  }
};

export function TextOverlay({ position = "bottom", title, content }: TextOverlayProps) {
  const baseClasses = "absolute left-0 right-0 backdrop-blur-sm";
  const positionClasses = position === "center" 
    ? "top-1/2 transform -translate-y-1/2 bg-black/60" 
    : "bottom-0 h-[30%] bg-gradient-to-t from-black/80 via-black/60 to-transparent";

  return (
    <div className={`${baseClasses} ${positionClasses}`}>
      <div className={`absolute ${position === "center" ? "inset-0" : "bottom-0 left-0 right-0"} p-8`}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4 font-serif">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-serif">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}

export function StoryTextOverlay({ currentPage, position = "bottom" }: { currentPage: number; position?: "bottom" | "center" }) {
  const story = storyContent[currentPage] || storyContent[1];
  return <DialogueBox character={story.character} content={story.content} position={position} />;
}
