interface TextOverlayProps {
  title: string;
  content: string;
  position?: "bottom" | "center";
}

const storyContent: Record<number, { title: string; content: string }> = {
  1: {
    title: "Chapter 1: The Awakening",
    content: "In the ancient lands where cherry blossoms dance with the wind, a young warrior discovers the power that has been dormant within. The temple bells echo across the mountains, calling forth a destiny that will reshape the very fabric of reality. As the morning mist rises, so too does the courage needed to face the trials ahead."
  },
  2: {
    title: "Chapter 2: The Journey Begins",
    content: "With newfound purpose burning in their heart, our hero sets forth on a path fraught with danger and wonder. The mountain passes test both body and spirit, while ancient guardians watch from the shadows. Each step forward is a step closer to understanding the true nature of the power within."
  },
  3: {
    title: "Chapter 3: Trials of Fire",
    content: "The first great trial arrives like thunder across the sky. Enemies emerge from the depths of forgotten realms, their power immense and their intentions dark. In this crucible of battle, our hero must learn to harness their abilities or risk losing everything they hold dear."
  },
  4: {
    title: "Chapter 4: The Truth Revealed",
    content: "In the heart of the ancient temple, long-buried secrets come to light. The true nature of the power, the reason for the trials, and the destiny that awaits - all becomes clear in a moment of profound revelation. Yet with knowledge comes the weight of choice."
  },
  5: {
    title: "Chapter 5: A New Dawn",
    content: "As the final battle concludes and the dust settles, a new era begins. The lessons learned, the friendships forged, and the power mastered all serve to create something greater than what came before. In the end, the true strength was found not in power alone, but in the bonds that unite us all."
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
  return <TextOverlay title={story.title} content={story.content} position={position} />;
}
