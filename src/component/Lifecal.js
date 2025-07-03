// import React, { useState } from "react";

// const LifeInsuranceCalculator = () => {
//   const [age, setAge] = useState('');
//   const [sumAssured, setSumAssured] = useState('');
//   const [term, setTerm] = useState('');
//   const [premium, setPremium] = useState(null);

//   const calculatePremium = () => {
//     if (!age || !sumAssured || !term) return;
//     // Sample formula: premium = sumAssured * term * ageFactor
//     const ageFactor = parseInt(age) > 40 ? 0.012 : 0.009;
//     const premiumResult = parseFloat(sumAssured) * parseInt(term) * ageFactor;
//     setPremium(premiumResult);
//   };

//   return (
//     <div className="max-w-md mx-auto p-6 bg-white shadow rounded-lg">
//       <h2 className="text-xl font-bold mb-4">Life Insurance Calculator</h2>

//       <input
//         type="number"
//         placeholder="Enter Age"
//         className="w-full border p-2 mb-4"
//         value={age}
//         onChange={(e) => setAge(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Sum Assured"
//         className="w-full border p-2 mb-4"
//         value={sumAssured}
//         onChange={(e) => setSumAssured(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Policy Term (years)"
//         className="w-full border p-2 mb-4"
//         value={term}
//         onChange={(e) => setTerm(e.target.value)}
//       />
//       <button
//         className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
//         onClick={calculatePremium}
//       >
//         Calculate
//       </button>

//       {premium !== null && (
//         <div className="mt-4 text-lg font-medium text-green-700">
//           Estimated Annual Premium: ₹{premium.toFixed(2)}
//         </div>
//       )}
//     </div>
//   );
// };

// export default LifeInsuranceCalculator;
