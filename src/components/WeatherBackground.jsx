import React from "react";

// Import background images
import Sunny from "../assets/Sunny.jpeg";
import Cloudy from "../assets/cloudy.jpeg";
import RainBg from "../assets/rain.jpeg";
import SnowBg from "../assets/snow.jpeg";
import FogBg from "../assets/fog.jpeg";

const bgMap = {
  Clear: Sunny,
  Clouds: Cloudy,
  Rain: RainBg,
  Drizzle: RainBg,
  Snow: SnowBg,
  Mist: FogBg,
  Smoke: FogBg,
  Haze: FogBg,
  Fog: FogBg,
  Thunderstorm: RainBg,
};

export default function WeatherBackground({ condition, children }) {
  const backgroundImage = bgMap[condition] || Sunny;

  return (
    <div
      className="flex flex-col items-center min-h-screen p-6 bg-cover bg-center transition-all duration-1000 relative"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-0"></div>

      {/* Render children on top */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
