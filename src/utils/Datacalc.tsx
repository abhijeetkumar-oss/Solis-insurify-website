// app/data/calculatorsData.ts

import { FaCalculator, FaHeartbeat, FaCar, FaHome } from "react-icons/fa";

// 1. Define the iconMap
export const iconMap = {
  calculator: FaCalculator,
  heartbeat: FaHeartbeat,
  car: FaCar,
  home: FaHome,
};

// 2. Define the type using keyof typeof iconMap
export type CalculatorData = {
  icon: keyof typeof iconMap;
  title: string;
  description: string;
  route: string;
};

// 3. Make calculatorsData an array
export const calculatorsData: CalculatorData[] = [
  {
    icon: "calculator",
    title: "Life Insurance Calculator",
    description: "Estimate how much life insurance coverage you need based on your financial situation.",
    route: "/calculator/life-insurance",
  },
  {
    icon: "heartbeat",
    title: "Health Insurance Estimator",
    description: "Calculate potential health insurance costs based on your age, location and health status.",
    route: "/calculator/health-insurance",
  },
  {
    icon: "car",
    title: "Auto Insurance Comparison",
    description: "Compare different auto insurance policies and their costs based on your vehicle details.",
    route: "/calculator/auto",
  },
  {
    icon: "home",
    title: "Home Insurance Calculator",
    description: "Determine the right amount of home insurance coverage based on your property value.",
    route: "/calculator/home",
  },
];

export default calculatorsData;