"use client";

import { useState, useMemo } from "react";
import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { SURGICAL_ITEMS } from "@/app/lib/surgicheck-data";
import { Check, ArrowLeft, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Level2Props {
  onComplete: () => void;
  onExit: () => void;
}

export const Level2: FC<Level2Props> = ({ onComplete, onExit }) => {
  const [collectedIds, setCollectedIds] = useState<number[]>([]);
  const [disappearingId, setDisappearingId] = useState<number | null>(null);

  const uncollectedItems = useMemo(() => 
    SURGICAL_ITEMS.filter(item => !collectedIds.includes(item.id)), 
    [collectedIds]
  );

  const displayItems = useMemo(() => uncollectedItems.slice(0, 5), [uncollectedItems]);

  const handleCollect = (itemId: number) => {
    setDisappearingId(itemId);
    setTimeout(() => {
      const newCollectedIds = [...collectedIds, itemId];
      setCollectedIds(newCollectedIds);
      setDisappearingId(null);
      if (newCollectedIds.length === SURGICAL_ITEMS.length) {
        setTimeout(onComplete, 500);
      }
    }, 300);
  };
  
  return (
    <div className="flex flex-col h-full relative">
       <Button variant="ghost" size="icon" className="absolute top-0 left-0" onClick={onExit}>
        <ArrowLeft className="h-4 w-4"/>
      </Button>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-primary">{collectedIds.length} / {SURGICAL_ITEMS.length}</h2>
        <p className="text-muted-foreground">PRODUCTS GATHERED</p>
      </div>

      <div className="flex-grow space-y-3 overflow-hidden">
        {displayItems.map((item, index) => (
          <div
            key={item.id}
            onClick={() => handleCollect(item.id)}
            className={cn(
              "flex items-center gap-4 p-4 rounded-lg border bg-background hover:bg-secondary transition-all duration-300 cursor-pointer animate-in fade-in slide-in-from-bottom-2",
              disappearingId === item.id && "opacity-0 translate-y-[-1rem] bg-green-50"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {disappearingId === item.id ? (
              <Check className="h-6 w-6 text-green-500" />
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground/50" />
            )}
            <span className="text-lg font-medium text-foreground">{item.name}</span>
          </div>
        ))}
        {displayItems.length === 0 && collectedIds.length > 0 && (
           <div className="text-center pt-16">
              <Check className="h-20 w-20 text-green-500 mx-auto animate-in zoom-in" />
              <p className="mt-4 text-lg text-muted-foreground">All items collected!</p>
           </div>
        )}
      </div>
      
    </div>
  );
};
