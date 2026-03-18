"use client";

import { useState, useEffect, useMemo } from "react";
import type { FC } from "react";
import { SURGICAL_ITEMS } from "@/app/lib/surgicheck-data";
import { HelpCircle, Check, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";

interface Level3Props {
  onComplete: () => void;
  registerGrabber: (grabber: () => void) => void;
  onExit: () => void;
}

export const Level3: FC<Level3Props> = ({ onComplete, registerGrabber, onExit }) => {
  const [collectedIds, setCollectedIds] = useState<number[]>([]);

  const handleSimulateGrab = () => {
    const nextItem = SURGICAL_ITEMS.find(item => !collectedIds.includes(item.id));
    if (nextItem) {
      setCollectedIds(prev => [...prev, nextItem.id]);
    }
  };

  useEffect(() => {
    registerGrabber(handleSimulateGrab);
  }, [collectedIds, registerGrabber]);

  useEffect(() => {
    if (collectedIds.length === SURGICAL_ITEMS.length) {
      setTimeout(onComplete, 500);
    }
  }, [collectedIds, onComplete]);

  const collectedItems = useMemo(() =>
    collectedIds.map(id => SURGICAL_ITEMS.find(item => item.id === id)).filter(Boolean),
    [collectedIds]
  );

  return (
    <div className="flex flex-col h-full relative">
       <Button variant="ghost" size="icon" className="absolute top-0 left-0" onClick={onExit}>
        <ArrowLeft className="h-4 w-4"/>
      </Button>
      <div className="text-center py-8">
        <HelpCircle className="h-16 w-16 text-primary mx-auto" />
        <p className="mt-4 text-muted-foreground max-w-sm mx-auto">
          Collect necessary products from the closet. Correct items will populate the list below upon success.
        </p>
      </div>
      
      <div className="flex-grow mt-6 border-t pt-4">
        <h3 className="font-bold mb-2">My List ({collectedIds.length} / {SURGICAL_ITEMS.length})</h3>
        {collectedItems.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-10">List populates on success...</p>
        ) : (
          <ul className="space-y-2">
            {collectedItems.map((item, index) => (
              <li 
                key={item!.id} 
                className="flex items-center gap-3 p-3 bg-secondary/50 rounded-md animate-in fade-in slide-in-from-bottom-2"
                style={{animationDelay: `${index * 30}ms`}}
              >
                <Check className="h-5 w-5 text-green-500" />
                <span className="font-medium">{item!.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
