import { MapPin } from "lucide-react";

interface MapDisplayProps {
  location?: string;
  imageUrl?: string;  // added
}

const MapDisplay = ({ location, imageUrl }: MapDisplayProps) => {
  return (
    <div className="w-full h-[450px] bg-card rounded-2xl shadow-card overflow-hidden border-2 border-border/50 hover-lift relative group">

      {imageUrl ? (
        // 🔥 SHOW ROOFTOP IMAGE FROM SUPABASE
        <img 
          src={imageUrl}
          alt="Rooftop"
          className="w-full h-full object-cover"
        />
      ) : (
        // 🔥 Your existing placeholder (when no image yet)
        <>
          <div className="absolute inset-0 opacity-5">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          {/* Placeholder content */}
          <div className="relative w-full h-full bg-gradient-to-br from-muted/30 via-muted/10 to-transparent flex items-center justify-center">
            <div className="text-center space-y-6 animate-slide-up">
              <div className="bg-gradient-solar w-24 h-24 rounded-2xl flex items-center justify-center mx-auto shadow-glow animate-pulse-slow group-hover:scale-110 transition-transform duration-500">
                <MapPin className="h-12 w-12 text-white" />
              </div>
              <div className="space-y-3">
                <p className="text-xl font-bold text-foreground">
                  {location ? `Location: ${location}` : "Map View"}
                </p>
                <p className="text-sm text-muted-foreground max-w-md px-4">
                  Map integration ready - connect your preferred mapping service
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MapDisplay;
