"use client";

import { useState, useCallback } from "react";
import type { FC } from "react";
import { MainMenu } from "@/components/surgicheck/MainMenu";
import { Level1 } from "@/components/surgicheck/Level1";
import { Level2 } from "@/components/surgicheck/Level2";
import { Level3 } from "@/components/surgicheck/Level3";
import { CompletionScreen } from "@/components/surgicheck/CompletionScreen";
import { Button } from "@/components/ui/button";

type GameState = "menu" | "level1" | "level2" | "level3" | "complete";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [level3Grabber, setLevel3Grabber] = useState<(() => void) | null>(null);

  const handleSelectDifficulty = (level: GameState) => {
    setGameState(level);
  };

  const handleComplete = () => {
    setGameState("complete");
  };

  const handleReturnToMenu = () => {
    setGameState("menu");
  };
  
  const registerLevel3Grabber = useCallback((grabber: () => void) => {
    setLevel3Grabber(() => grabber);
  }, []);

  const renderGameState = () => {
    switch (gameState) {
      case "menu":
        return <MainMenu onSelectDifficulty={handleSelectDifficulty} />;
      case "level1":
        return <Level1 onComplete={handleComplete} onExit={handleReturnToMenu}/>;
      case "level2":
        return <Level2 onComplete={handleComplete} onExit={handleReturnToMenu}/>;
      case "level3":
        return <Level3 onComplete={handleComplete} registerGrabber={registerLevel3Grabber} onExit={handleReturnToMenu} />;
      case "complete":
        return <CompletionScreen onReturnToMenu={handleReturnToMenu} />;
      default:
        return <MainMenu onSelectDifficulty={handleSelectDifficulty} />;
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-900 p-4 font-body bg-[url('https://picsum.photos/seed/vr-bg/1920/1080')] bg-cover bg-center">
      <div className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-background/80 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
        <div className="min-h-[480px] flex flex-col">
          {renderGameState()}
        </div>
      </div>
      {gameState === 'level3' && level3Grabber && (
        <div className="absolute top-1/4 mt-4">
          <Button onClick={level3Grabber} variant="outline" className="bg-background/80 hover:bg-background">
            Simulate Correct VR Grab
          </Button>
        </div>
      )}
    </main>
  );
}
