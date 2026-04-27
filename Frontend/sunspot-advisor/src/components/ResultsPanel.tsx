const ResultsPanel = ({ data }) => {
  return (
    <div className="p-6 rounded-xl shadow-xl bg-white space-y-4">

      <h2 className="text-3xl font-bold">Solar Analysis Results</h2>

      <p className="text-muted">Location: {data.place_name}</p>

      <div className="grid grid-cols-2 gap-4 text-lg">
        
        <p><b>Rooftop Area:</b> {data.rooftop_area} m²</p>
        <p><b>Number of Panels:</b> {data.num_panels}</p>
        
        <p><b>Estimated Cost:</b> ₹{data.estimated_cost}</p>
        <p><b>Monthly Savings:</b> ₹{data.monthly_savings}</p>

        <p><b>Annual Savings:</b> ₹{data.annual_savings}</p>
        <p><b>Installation Time:</b> 7–10 Days</p>

      </div>

    </div>
  );
};

export default ResultsPanel;
