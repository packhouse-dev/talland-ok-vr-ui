import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Home } from "lucide-react";

interface CompletionScreenProps {
  onReturnToMenu: () => void;
}

export const CompletionScreen: FC<CompletionScreenProps> = ({ onReturnToMenu }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in zoom-in-95 duration-500">
      <CheckCircle2 className="h-24 w-24 text-green-500" />
      <h1 className="mt-6 text-3xl font-bold text-foreground sm:text-4xl">
        Surgery Prep Complete!
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        You have successfully gathered all necessary items.
      </p>
      <Button className="mt-10" size="lg" onClick={onReturnToMenu}>
        <Home className="mr-2 h-4 w-4"/>
        Return to Menu
      </Button>
    </div>
  );
};
