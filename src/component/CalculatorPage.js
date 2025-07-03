import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import GenericCalculator from "../component/Genericcal";

const calculatorConfigs = {
  life: {
    title: "Life Insurance Calculator",
    fields: [
      { name: "age", label: "Age", type: "number", placeholder: "Enter your age" },
      { name: "income", label: "Annual Income", type: "number", placeholder: "Enter your income" },
      { name: "dependents", label: "Dependents", type: "number", placeholder: "Number of dependents" }
    ],
    calculate: (data) => {
      const income = Number(data.income) || 0;
      const dependents = Number(data.dependents) || 0;
      return income * 10 + dependents * 50000;
    },
    resultLabel: "Recommended Coverage"
  },
  health: {
    title: "Health Insurance Estimator",
    fields: [
      { name: "age", label: "Age", type: "number", placeholder: "Enter your age" },
      { name: "members", label: "Family Members", type: "number", placeholder: "Number of members" }
    ],
    calculate: (data) => {
      const base = 5000;
      const members = Number(data.members) || 1;
      return base * members;
    },
    resultLabel: "Estimated Premium"
  },
  auto: {
    title: "Auto Insurance Comparison",
    fields: [
      { name: "carValue", label: "Car Value", type: "number", placeholder: "Enter car value" },
      { name: "carAge", label: "Car Age", type: "number", placeholder: "Enter car age" }
    ],
    calculate: (data) => {
      const value = Number(data.carValue) || 0;
      const age = Number(data.carAge) || 0;
      return value * 0.05 * (5 - age > 0 ? 5 - age : 1);
    },
    resultLabel: "Estimated Premium"
  },
  home: {
    title: "Home Insurance Calculator",
    fields: [
      { name: "propertyValue", label: "Property Value", type: "number", placeholder: "Enter property value" }
    ],
    calculate: (data) => {
      const value = Number(data.propertyValue) || 0;
      return value * 0.002;
    },
    resultLabel: "Estimated Premium"
  }
};

const CalculatorPage = () => {
  const { type } = useParams();
  const config = calculatorConfigs[type];

  if (!config) return <div className="text-center mt-10">Calculator not found.</div>;

  return (
    <div className=" min-h-screen flex flex-col items-center justify-center bg-gray-50 py-16">
      <GenericCalculator
        title={config.title}
        fields={config.fields}
        calculate={config.calculate}
        resultLabel={config.resultLabel}
      />
    </div>
  );
};

export default CalculatorPage;