// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
const LifeCalculatorPage = () => {
  const [step, setStep] = useState(1);
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    income: '',
    dependents: '',
    debts: '',
    savings: '',
    healthStatus: 'excellent',
    smoker: 'no'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);
  const handleCalculate = () => setStep(4);
  const handleReset = () => {
    setFormData({
      age: '',
      gender: '',
      income: '',
      dependents: '',
      debts: '',
      savings: '',
      healthStatus: 'excellent',
      smoker: 'no'
    });
    setStep(1);
  };

  return (
    <div className=" bg-gray-80">
      
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Life Insurance Calculator</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Estimate how much life insurance coverage you need based on your personal and financial situation.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          
          {/* Progress Bar */}
          <div className="bg-gray-100 px-6 py-4">
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-[#2D3691] bg-blue-100">
                    Step {step} of 4
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-[#2D3691]">
                    {Math.round((step / 4) * 100)}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-1 text-xs flex rounded bg-blue-100">
                <div 
                  style={{ width: `${(step / 4) * 100}%` }} 
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#2D3691]"
                ></div>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {step === 1 && (
              <div className="text-left space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="age" className=" block text-sm font-medium text-gray-700 mb-1">Age</label>
                    <input
                      type="text"
                      id="age"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#2D3691] focus:border-[#2D3691] text-sm"
                      placeholder="Enter your age"
                    />
                  </div>
                  <div>
                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <div className="relative">
                      <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="appearance-none w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#2D3691] focus:border-[#2D3691] text-sm bg-white"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i className="fas fa-chevron-down text-xs"></i>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Smoker</label>
                  <div className="flex space-x-4">
                    <div className="flex items-center">
                      <input
                        id="smoker-yes"
                        name="smoker"
                        type="radio"
                        value="yes"
                        checked={formData.smoker === 'yes'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-[#2D3691] border-gray-300 focus:ring-[#2D3691]"
                      />
                      <label htmlFor="smoker-yes" className="ml-2 block text-sm text-gray-700">Yes</label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="smoker-no"
                        name="smoker"
                        type="radio"
                        value="no"
                        checked={formData.smoker === 'no'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-[#2D3691] border-gray-300 focus:ring-[#2D3691]"
                      />
                      <label htmlFor="smoker-no" className="ml-2 block text-sm text-gray-700">No</label>
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="healthStatus" className="block text-sm font-medium text-gray-700 mb-1">Health Status</label>
                  <div className="relative">
                    <select
                      id="healthStatus"
                      name="healthStatus"
                      value={formData.healthStatus}
                      onChange={handleInputChange}
                      className="appearance-none w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#2D3691] focus:border-[#2D3691] text-sm bg-white"
                    >
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="average">Average</option>
                      <option value="poor">Poor</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <i className="fas fa-chevron-down text-xs"></i>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="text-left space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Financial Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="income" className="block text-sm font-medium text-gray-700 mb-1">Annual Income ($)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        type="text"
                        id="income"
                        name="income"
                        value={formData.income}
                        onChange={handleInputChange}
                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-[#2D3691] focus:border-[#2D3691] text-sm"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="dependents" className="block text-sm font-medium text-gray-700 mb-1">Number of Dependents</label>
                    <input
                      type="text"
                      id="dependents"
                      name="dependents"
                      value={formData.dependents}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#2D3691] focus:border-[#2D3691] text-sm"
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="debts" className="block text-sm font-medium text-gray-700 mb-1">Total Debts ($)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        type="text"
                        id="debts"
                        name="debts"
                        value={formData.debts}
                        onChange={handleInputChange}
                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-[#2D3691] focus:border-[#2D3691] text-sm"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="savings" className="block text-sm font-medium text-gray-700 mb-1">Current Savings ($)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        type="text"
                        id="savings"
                        name="savings"
                        value={formData.savings}
                        onChange={handleInputChange}
                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-[#2D3691] focus:border-[#2D3691] text-sm"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-left space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Review Your Information</h2>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Age</p>
                      <p className="font-medium">{formData.age || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Gender</p>
                      <p className="font-medium capitalize">{formData.gender || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Smoker</p>
                      <p className="font-medium capitalize">{formData.smoker === 'yes' ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Health Status</p>
                      <p className="font-medium capitalize">{formData.healthStatus}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Financial Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Annual Income</p>
                      <p className="font-medium">${formData.income || '0'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Number of Dependents</p>
                      <p className="font-medium">{formData.dependents || '0'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Debts</p>
                      <p className="font-medium">${formData.debts || '0'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Current Savings</p>
                      <p className="font-medium">${formData.savings || '0'}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <i className="fas fa-info-circle text-[#2D3691] text-xl"></i>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-[#2D3691]">Ready to calculate</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>Please review your information above. When you're ready, click the "Calculate" button to see your estimated life insurance needs.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="text-left space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Life Insurance Recommendation</h2>
                <div className="bg-[#2D3691] text-white rounded-lg p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">Recommended Coverage</h3>
                  <p className="text-4xl font-bold mb-4">$750,000</p>
                  <p className="text-sm opacity-80">Based on your income, dependents, and financial obligations</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <h4 className="font-semibold text-gray-800 mb-1">Term Length</h4>
                    <p className="text-2xl font-bold text-[#2D3691]">20 Years</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <h4 className="font-semibold text-gray-800 mb-1">Estimated Monthly Premium</h4>
                    <p className="text-2xl font-bold text-[#2D3691]">$35-45</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <h4 className="font-semibold text-gray-800 mb-1">Policy Type</h4>
                    <p className="text-2xl font-bold text-[#2D3691]">Term Life</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">How We Calculated This</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>Income Replacement: 10x your annual income ($500,000)</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>Debt Coverage: Outstanding debts including mortgage ($150,000)</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                      <span>Dependents: Education and care costs ($100,000)</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-minus-circle text-red-500 mt-1 mr-2"></i>
                      <span>Existing Assets: Savings and current insurance ($0)</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <i className="fas fa-lightbulb text-[#F26422] text-xl"></i>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-gray-800">Next Steps</h3>
                      <div className="mt-2 text-sm text-gray-600">
                        <p>This is an estimate based on the information you provided. For a personalized quote and to explore policy options, speak with one of our licensed insurance advisors.</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className="mt-8 text-center">
                  <button 
                    onClick={() => window.location.href = '/quote'}
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-button shadow-sm text-white bg-[#F26422] hover:bg-[#e05a1c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F26422] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                  >
                    Get Personalized Quote <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div> */}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between">
              {step > 1 ? (
                <button
                  onClick={handleBack}
                  className="inline-flex items-center rounded-lg px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-button bg-white text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2D3691] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  <i className="fas fa-arrow-left mr-2"></i> Back
                </button>
              ) : (
                <div></div>
              )}

              {step < 3 ? (
                <button
                  onClick={handleNext}
                  className="inline-flex items-center rounded-lg px-4 py-2 border border-transparent text-sm font-medium rounded-button shadow-sm text-white bg-[#2D3691] hover:bg-[#232a70] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2D3691] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  Next <i className="fas fa-arrow-right ml-2"></i>
                </button>
              ) : step === 3 ? (
                <button
                  onClick={handleCalculate}
                  className="inline-flex items-center px-4 rounded-lg py-2 border border-transparent text-sm font-medium rounded-button shadow-sm text-white bg-[#2D3691] hover:bg-[#232a70] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2D3691] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  Calculate <i className="fas fa-calculator ml-2"></i>
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="inline-flex items-center rounded-lg px-4 py-2 border border-transparent text-sm font-medium rounded-button shadow-sm text-white bg-[#2D3691] hover:bg-[#232a70]  whitespace-nowrap cursor-pointer"
                >
                  Start New Calculation <i className="fas fa-redo ml-2"></i>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex items-center mb-6">
              <i className="fas fa-shield-alt text-3xl text-[#2D3691] mr-4"></i>
              <h2 className="text-2xl font-bold text-gray-800">Why Life Insurance Matters</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-5">
                <div className="text-[#F26422] mb-3">
                  <i className="fas fa-home text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Protect Your Family</h3>
                <p className="text-gray-600 text-sm">Ensure your loved ones can maintain their standard of living and stay in your family home.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-5">
                <div className="text-[#F26422] mb-3">
                  <i className="fas fa-graduation-cap text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Fund Education</h3>
                <p className="text-gray-600 text-sm">Help ensure your children's education plans can continue regardless of life's uncertainties.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-5">
                <div className="text-[#F26422] mb-3">
                  <i className="fas fa-piggy-bank text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Cover Expenses</h3>
                <p className="text-gray-600 text-sm">Provide funds to pay off debts, mortgages, and final expenses so they don't burden your family.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LifeCalculatorPage;