import React from "react";
import DayIcon from "../icons/DayIcon";
import CloudsIcon from "../icons/CloudsIcon";
import RainIcon from "../icons/RainIcon";
import SnowIcon from "../icons/SnowIcon";
import FogIcon from "../icons/FogIcon";
import ThunderIcon from "../icons/ThunderIcon";

const iconMap = {
  Clear: DayIcon,
  Clouds: CloudsIcon,
  Rain: RainIcon,
  Drizzle: RainIcon,
  Snow: SnowIcon,
  Mist: FogIcon,
  Smoke: FogIcon,
  Haze: FogIcon,
  Fog: FogIcon,
  Thunderstorm: ThunderIcon,
};

export default function WeatherIcon({ condition, className = "w-24 h-24 mx-auto animate-float" }) {
  const Icon = iconMap[condition] || DayIcon;
  return <Icon className={className} />;
}
