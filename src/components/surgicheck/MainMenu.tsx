import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";

type GameState = "menu" | "level1" | "level2" | "level3" | "complete";

interface MainMenuProps {
  onSelectDifficulty: (level: GameState) => void;
}

export const MainMenu: FC<MainMenuProps> = ({ onSelectDifficulty }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in duration-500">
      <h1 className="text-4xl font-bold text-primary tracking-tight sm:text-5xl">
        SurgiCheck VR
      </h1>
      <p className="mt-4 text-lg text-foreground/80">
        Virtual Reality Surgical Checklist Training
      </p>
      <div className="mt-12 space-y-4 w-full max-w-xs">
        <Button
          className="w-full justify-between"
          size="lg"
          onClick={() => onSelectDifficulty("level1")}
        >
          <span>Level 1: Easy</span>
          <MoveRight />
        </Button>
        <Button
          className="w-full justify-between"
          size="lg"
          onClick={() => onSelectDifficulty("level2")}
        >
          <span>Level 2: Medium</span>
          <MoveRight />
        </Button>
        <Button
          className="w-full justify-between"
          size="lg"
          onClick={() => onSelectDifficulty("level3")}
        >
          <span>Level 3: Expert</span>
          <MoveRight />
        </Button>
      </div>
    </div>
  );
};
