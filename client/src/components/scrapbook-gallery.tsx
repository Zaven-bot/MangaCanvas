import { motion } from "framer-motion";

interface ScrapbookImage {
  id: number;
  alt: string;
  className: string;
  containerClass: string;
}

interface ScrapbookGalleryProps {
  currentPage: number;
}

const pageLayouts: Record<number, ScrapbookImage[]> = {
  1: [
    {
      id: 1,
      alt: "Hi! I'm Ian :)",
      className: "w-80 h-64",
      containerClass: "absolute top-12 left-12 scrapbook-tilt-1 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Portfolio stats",
      className: "w-56 h-72",
      containerClass: "absolute top-24 right-16 scrapbook-tilt-2 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Welcome to my story",
      className: "w-64 h-48",
      containerClass: "absolute bottom-32 left-32 scrapbook-tilt-3 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  2: [
    {
      id: 1,
      alt: "Cherry blossoms with temple",
      className: "w-80 h-64",
      containerClass: "absolute top-12 left-12 scrapbook-tilt-1 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Portrait of determined character",
      className: "w-56 h-72",
      containerClass: "absolute top-24 right-16 scrapbook-tilt-2 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Dynamic action scene",
      className: "w-64 h-48",
      containerClass: "absolute bottom-32 left-32 scrapbook-tilt-3 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 4,
      alt: "Mystical atmospheric detail",
      className: "w-48 h-32",
      containerClass: "absolute bottom-16 right-24 scrapbook-tilt-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  3: [
    {
      id: 1,
      alt: "Mountain landscape",
      className: "w-72 h-56",
      containerClass: "absolute top-16 right-12 scrapbook-tilt-2 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Character close-up",
      className: "w-64 h-80",
      containerClass: "absolute top-20 left-20 scrapbook-tilt-1 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Ancient artifact",
      className: "w-52 h-40",
      containerClass: "absolute bottom-24 right-32 scrapbook-tilt-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  4: [
    {
      id: 1,
      alt: "Epic battle scene",
      className: "w-96 h-64",
      containerClass: "absolute top-8 left-1/2 transform -translate-x-1/2 scrapbook-tilt-1 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Magical energy",
      className: "w-48 h-60",
      containerClass: "absolute bottom-40 left-16 scrapbook-tilt-3 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Supporting character",
      className: "w-56 h-44",
      containerClass: "absolute bottom-40 right-20 scrapbook-tilt-2 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 4,
      alt: "Environmental detail",
      className: "w-40 h-32",
      containerClass: "absolute bottom-12 left-1/3 scrapbook-tilt-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  5: [
    {
      id: 1,
      alt: "Climactic moment",
      className: "w-88 h-60",
      containerClass: "absolute top-20 left-16 scrapbook-tilt-2 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Emotional revelation",
      className: "w-60 h-76",
      containerClass: "absolute top-12 right-20 scrapbook-tilt-1 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Symbolic element",
      className: "w-44 h-36",
      containerClass: "absolute bottom-20 left-1/2 transform -translate-x-1/2 scrapbook-tilt-3 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  6: [
    {
      id: 1,
      alt: "Resolution scene",
      className: "w-80 h-52",
      containerClass: "absolute top-16 left-1/2 transform -translate-x-1/2 scrapbook-tilt-1 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Peaceful aftermath",
      className: "w-64 h-68",
      containerClass: "absolute bottom-32 left-20 scrapbook-tilt-2 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "New beginning",
      className: "w-56 h-48",
      containerClass: "absolute bottom-24 right-24 scrapbook-tilt-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  7: [
    {
      id: 1,
      alt: "Training montage",
      className: "w-84 h-58",
      containerClass: "absolute top-14 left-14 scrapbook-tilt-1 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Master's teachings",
      className: "w-58 h-74",
      containerClass: "absolute top-18 right-18 scrapbook-tilt-3 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Inner strength awakens",
      className: "w-60 h-44",
      containerClass: "absolute bottom-28 left-28 scrapbook-tilt-2 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  8: [
    {
      id: 1,
      alt: "Final confrontation",
      className: "w-92 h-66",
      containerClass: "absolute top-10 left-1/2 transform -translate-x-1/2 scrapbook-tilt-1 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Power unleashed",
      className: "w-52 h-64",
      containerClass: "absolute bottom-36 left-14 scrapbook-tilt-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Victory through unity",
      className: "w-54 h-42",
      containerClass: "absolute bottom-36 right-16 scrapbook-tilt-2 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  9: [
    {
      id: 1,
      alt: "World transformed",
      className: "w-78 h-54",
      containerClass: "absolute top-18 left-16 scrapbook-tilt-2 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Friends reunited",
      className: "w-62 h-70",
      containerClass: "absolute top-14 right-22 scrapbook-tilt-1 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Wisdom gained",
      className: "w-46 h-38",
      containerClass: "absolute bottom-22 left-1/3 scrapbook-tilt-3 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ],
  10: [
    {
      id: 1,
      alt: "New horizon",
      className: "w-88 h-56",
      containerClass: "absolute top-12 left-1/2 transform -translate-x-1/2 scrapbook-tilt-1 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    },
    {
      id: 2,
      alt: "Legacy continues",
      className: "w-66 h-72",
      containerClass: "absolute bottom-30 left-18 scrapbook-tilt-2 shadow-lg hover:shadow-xl transition-shadow duration-300"
    },
    {
      id: 3,
      alt: "Thank you for reading",
      className: "w-58 h-50",
      containerClass: "absolute bottom-26 right-26 scrapbook-tilt-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
    }
  ]
};

export function ScrapbookGallery({ currentPage }: ScrapbookGalleryProps) {
  const images = pageLayouts[currentPage] || pageLayouts[1];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100
      }
    }
  };

  return (
    <div className="absolute inset-0 p-8 flex items-center justify-center">
      <motion.div 
        className="relative w-full max-w-6xl h-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {images.map((image, index) => (
          <motion.div 
            key={`${currentPage}-${image.id}`}
            className={image.containerClass}
            variants={imageVariants}
            whileHover={{ 
              scale: 1.05, 
              zIndex: 10,
              transition: { duration: 0.2 }
            }}
          >
            <div className={`${image.className} bg-white dark:bg-gray-700 rounded-lg p-2 border border-gray-300 dark:border-gray-600`}>
              <div className="w-full h-full bg-gray-200 dark:bg-gray-600 rounded image-placeholder flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm font-medium">
                {image.alt}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
