import { motion } from "framer-motion";

interface DialogueBoxProps {
  character: string;
  content: string;
  position?: "bottom" | "center";
}

export function DialogueBox({ character, content, position = "bottom" }: DialogueBoxProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: position === "bottom" ? 50 : 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const baseClasses = "absolute left-0 right-0";
  const positionClasses = position === "center" 
    ? "top-1/2 transform -translate-y-1/2" 
    : "bottom-0";

  return (
    <div className={`${baseClasses} ${positionClasses} p-4 md:p-8 z-20`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto"
      >
        {/* Character Name Tag */}
        <motion.div 
          variants={textVariants}
          className="mb-3"
        >
          <div className="inline-block bg-white dark:bg-gray-800 rounded-t-lg px-4 py-2 border-2 border-gray-300 dark:border-gray-600 border-b-0 shadow-md">
            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wide">
              {character}
            </span>
          </div>
        </motion.div>

        {/* Dialogue Box */}
        <motion.div 
          variants={textVariants}
          className="bg-white dark:bg-gray-800 rounded-lg rounded-tl-none border-2 border-gray-300 dark:border-gray-600 shadow-xl p-6 relative"
        >
          {/* Speech bubble pointer */}
          <div className="absolute -top-2 left-4 w-4 h-4 bg-white dark:bg-gray-800 border-l-2 border-t-2 border-gray-300 dark:border-gray-600 transform rotate-45"></div>
          
          {/* Text content */}
          <p className="text-lg md:text-xl text-gray-800 dark:text-gray-200 leading-relaxed font-serif">
            {content}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}