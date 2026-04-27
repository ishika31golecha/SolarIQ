import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface SearchBarProps {
  onSearch: (location: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim()) {
      onSearch(location);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="flex gap-3">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input
            type="text"
            placeholder="Enter location (e.g., 123 Main St, New York)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="pl-12 h-14 text-base shadow-card border-2 focus:border-primary transition-all duration-300"
          />
        </div>
        <Button 
          type="submit" 
          variant="hero" 
          size="lg"
          className="px-10 h-14 text-base font-semibold hover-scale"
        >
          Analyze
        </Button>
      </div>
    </form>
  );
};

export default SearchBar;
