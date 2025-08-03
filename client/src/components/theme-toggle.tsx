import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/theme-context";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={toggleTheme}
        className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 animate-float"
        size="icon"
      >
        {darkMode ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </Button>
    </div>
  );
}
