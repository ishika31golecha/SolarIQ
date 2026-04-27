import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle, XCircle } from "lucide-react";

interface StatusModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "plain-area" | "already-installed" | "error";
  message: string;
}

const StatusModal = ({ open, onOpenChange, type, message }: StatusModalProps) => {
  const getIcon = () => {
    switch (type) {
      case "already-installed":
        return <CheckCircle className="h-12 w-12 text-primary" />;
      case "plain-area":
        return <XCircle className="h-12 w-12 text-destructive" />;
      default:
        return <AlertCircle className="h-12 w-12 text-muted-foreground" />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case "already-installed":
        return "Solar Panels Already Installed";
      case "plain-area":
        return "Installation Not Possible";
      default:
        return "Notice";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-2">
        <DialogHeader>
          <div className="flex justify-center mb-6 animate-scale-in">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-4 rounded-2xl">
              {getIcon()}
            </div>
          </div>
          <DialogTitle className="text-center text-2xl font-bold animate-fade-in">{getTitle()}</DialogTitle>
          <DialogDescription className="text-center text-base pt-3 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {message}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center mt-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <Button 
            onClick={() => onOpenChange(false)} 
            variant="hero"
            className="px-8"
          >
            Understood
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StatusModal;
