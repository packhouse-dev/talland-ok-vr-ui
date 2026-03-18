"use client";

import { useState, useMemo } from "react";
import type { FC } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SURGICAL_ITEMS, getImage } from "@/app/lib/surgicheck-data";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Level1Props {
  onComplete: () => void;
  onExit: () => void;
}

export const Level1: FC<Level1Props> = ({ onComplete, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const currentItem = useMemo(() => SURGICAL_ITEMS[currentIndex], [currentIndex]);
  const itemImage = useMemo(() => getImage(currentItem?.imageId), [currentItem]);
  
  const handleGrab = () => {
    setIsExiting(true);
    setTimeout(() => {
      if (currentIndex < SURGICAL_ITEMS.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setIsExiting(false);
      } else {
        onComplete();
      }
    }, 300);
  };

  const progressValue = ((currentIndex) / SURGICAL_ITEMS.length) * 100;

  return (
    <div className="flex flex-col h-full relative">
       <Button variant="ghost" size="icon" className="absolute top-0 left-0" onClick={onExit}>
        <ArrowLeft className="h-4 w-4"/>
      </Button>
      <div className="flex-grow flex flex-col items-center justify-center text-center">
        {currentItem && itemImage ? (
          <div
            key={currentIndex}
            className="flex flex-col items-center animate-in fade-in-0 slide-in-from-bottom-5 duration-300"
          >
            <div className="relative w-full max-w-sm aspect-video rounded-lg overflow-hidden bg-muted shadow-inner mb-6">
              <Image
                src={itemImage.imageUrl}
                alt={itemImage.description}
                fill
                className={cn(
                  "object-cover transition-all duration-300",
                  isExiting && "opacity-50 brightness-75"
                )}
                data-ai-hint={itemImage.imageHint}
              />
              {isExiting && (
                <div className="absolute inset-0 flex items-center justify-center bg-green-500/20 animate-in fade-in zoom-in-95 duration-300">
                  <Check className="h-24 w-24 text-white drop-shadow-lg" />
                </div>
              )}
            </div>
            <div
              className={cn(
                "transition-opacity duration-200",
                isExiting && "opacity-0"
              )}
            >
              <h2 className="text-2xl font-bold text-foreground">{currentItem.name}</h2>
              <p className="mt-2 text-muted-foreground">Collect and place in basket to proceed.</p>
            </div>
          </div>
        ) : null}
      </div>
      <div className="mt-auto pt-4">
        <Button className="w-full" size="lg" onClick={handleGrab} disabled={isExiting}>
          Simulate Grab
        </Button>
        <div className="flex items-center gap-4 mt-4">
            <Progress value={progressValue} className="h-2" />
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">{currentIndex} / {SURGICAL_ITEMS.length}</span>
        </div>
      </div>
    </div>
  );
};
