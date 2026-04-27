import { useState } from "react";
import { Sun, Zap, DollarSign, TrendingUp } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import MapDisplay from "@/components/MapDisplay";
import ResultsPanel from "@/components/ResultsPanel";
import StatusModal from "@/components/StatusModal";

import heroImage from "@/assets/solar-hero.jpg";
import solarIcon from "@/assets/solar-icon.png";
import solarIllustration from "@/assets/solar-illustration.png";

const Index = () => {
  const [searchedLocation, setSearchedLocation] = useState<string>("");
  const [showResults, setShowResults] = useState(false);
  const [showSolarDetailsButton, setShowSolarDetailsButton] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<
    "plain-area" | "already-installed" | "error"
  >("error");
  const [modalMessage, setModalMessage] = useState("");

  const [fetchedSolarData, setFetchedSolarData] = useState<any>(null);

  // --------------------------------------------------------
  // Convert Supabase image URL → Blob → Send to ML model
  // --------------------------------------------------------
  async function detectSolarFromUrl(imageUrl: string) {
    const response = await fetch(imageUrl);
    const blob = await response.blob();

    const formData = new FormData();
    formData.append("file", blob, "rooftop.jpg");

    const res = await fetch("http://127.0.0.1:9000/predict", {
      method: "POST",
      body: formData,
    });

    return await res.json();
  }

  // --------------------------------------------------------
  // SEARCH HANDLER
  // --------------------------------------------------------
  const handleSearch = async (location: string) => {
    try {
      setSearchedLocation(location);
      setShowResults(false);
      setShowSolarDetailsButton(false);

      console.log("Sending request to backend...");

      const res = await fetch("http://127.0.0.1:8000/search/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location }),
      });

      const data = await res.json();
      console.log("BACKEND DATA:", data);

      if (!data.success) {
        setModalType("error");
        setModalMessage(data.message);
        setModalOpen(true);
        return;
      }

      const imageUrl = data.image_url;

      // -----------------------------------------
      // ML MODEL DETECTION (IMPORTANT PART)
      // -----------------------------------------
      const mlResult = await detectSolarFromUrl(imageUrl);

      console.log("ML RESULT:", mlResult);

      if (mlResult.solar_panel === true) {
        // ⚠️ POPUP: Solar panel already installed
        setModalType("already-installed");
        setModalMessage("Solar panels are already installed on this rooftop.");
        setModalOpen(true);
        return;
      }

      // ------------------------------------------------------
      // NO SOLAR PANELS FOUND → Show "Show Details" button
      // ------------------------------------------------------
      setFetchedSolarData({
        place_name: data.place_name,
        imageUrl: imageUrl,
        rooftop_area: data.rooftop_area,
        num_panels: data.num_panels,
        estimated_cost: data.estimated_cost,
        monthly_savings: data.monthly_savings,
        annual_savings: data.annual_savings,
      });

      setShowSolarDetailsButton(true);
    } catch (error) {
      console.error(error);
      setModalType("error");
      setModalMessage("Server unreachable. Check backend.");
      setModalOpen(true);
    }
  };

  // --------------------------------------------------------

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Background Hero */}
      <div
        className="absolute inset-0 opacity-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Floating Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-5 flex items-center gap-3">
          <div className="bg-gradient-solar p-2.5 rounded-xl shadow-glow hover-scale overflow-hidden">
            <img src={solarIcon} alt="SolarIQ" className="h-7 w-7 object-cover" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-solar bg-clip-text text-transparent">
            SolarIQ
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16 relative z-10">
        {/* Title Section */}
        <div className="text-center space-y-8 mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground animate-slide-up">
            Analyze Your{" "}
            <span className="bg-gradient-solar bg-clip-text text-transparent">
              Solar Potential
            </span>
          </h2>

          <p
            className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Enter your location to get instant insights on rooftop feasibility,
            installation cost, and long-term savings.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-16">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Show Details Button */}
        {showSolarDetailsButton && !showResults && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowResults(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              Show Solar Details
            </button>
          </div>
        )}

        {/* Results Section */}
        {showResults && fetchedSolarData && (
          <div className="space-y-10 animate-fade-in">
            <MapDisplay
              location={searchedLocation}
              imageUrl={fetchedSolarData.imageUrl}
            />
            <ResultsPanel data={fetchedSolarData} />
          </div>
        )}

        {/* Empty State */}
        {!showResults && !modalOpen && !showSolarDetailsButton && (
          <div className="text-center py-24 space-y-6 animate-fade-in">
            <div className="w-32 h-32 rounded-2xl mx-auto mb-6 shadow-glow animate-float overflow-hidden">
              <img
                src={solarIllustration}
                alt="Solar Panels"
                className="w-full h-full object-contain"
              />
            </div>

            <h3 className="text-3xl font-bold text-foreground">Ready to Go Solar?</h3>

            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Enter a location above to analyze rooftop solar potential.
            </p>
          </div>
        )}
      </main>

      {/* Modal */}
      <StatusModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        type={modalType}
        message={modalMessage}
      />
    </div>
  );
};

export default Index;
