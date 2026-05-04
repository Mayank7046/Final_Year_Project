import { useEffect, useState } from "react";
import { Radar, Car, Bike } from "lucide-react";

function LiveDriversBadge({ showPanel }) {
  const [driverCount, setDriverCount] = useState(0);
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    // Simulate finding drivers over time
    setIsScanning(true);
    setDriverCount(0);

    const scanTimer = setTimeout(() => {
      setIsScanning(false);
      // Generate a random number of nearby drivers (between 3 and 12)
      setDriverCount(Math.floor(Math.random() * 10) + 3);
    }, 2500);

    // Periodically update the driver count to make it feel "live"
    const updateTimer = setInterval(() => {
      if (!isScanning) {
        setDriverCount((prev) => {
          // Slight fluctuation in drivers nearby
          const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
          const newCount = prev + change;
          return newCount < 1 ? 1 : newCount; // Keep at least 1
        });
      }
    }, 8000);

    return () => {
      clearTimeout(scanTimer);
      clearInterval(updateTimer);
    };
  }, [showPanel]); // Re-scan when panel changes

  return (
    <div className="absolute top-20 right-4 z-50 transition-all duration-500 ease-in-out">
      <div className="bg-white/90 backdrop-blur-md shadow-xl border border-zinc-200 rounded-full px-4 py-2 flex items-center gap-3">
        {isScanning ? (
          <>
            <Radar className="animate-spin text-blue-600" size={20} />
            <span className="text-sm font-semibold text-zinc-700">Scanning area...</span>
          </>
        ) : (
          <>
            <div className="relative">
              <Car className="text-green-600" size={20} />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></div>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-sm font-bold text-zinc-800">
              {driverCount} Drivers Nearby
            </span>
          </>
        )}
      </div>
    </div>
  );
}

export default LiveDriversBadge;
