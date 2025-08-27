'use client';
import React, { useState, useRef, useEffect } from "react";
import { FaChevronDown, FaChevronUp, FaArrowRight } from "react-icons/fa";

const insuranceTypes: string[] = [
  "Health Insurance",
  "Life Insurance",
  "Motor Insurance",
  "Group Insurance",
  "Personal Accident Insurance",
  "Travel Insurance",
  "Business Insurance",
  "Other Insurance",
];

type FormAlert = { type: "success" | "error"; text: string };

const InsuranceForm: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [lastname, setLastName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [pincode, setPincode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formAlert, setFormAlert] = useState<FormAlert | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Validation
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!selectedType) newErrors.selectedType = "Insurance type is required";
    if (!name.trim()) newErrors.name = "First name is required";
    if (!lastname.trim()) newErrors.lastname = "Last name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(phone)) newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) newErrors.email = "Enter a valid email";
      if (!pincode.trim()) {
    newErrors.pincode = "Pincode is required";
  } 
  // ✅ Indian pincode check: 6 digits, cannot start with 0
  else if (!/^[1-9][0-9]{5}$/.test(pincode)) {
    newErrors.pincode = "Enter a valid 6-digit Indian pincode";
  }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormAlert(null);

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setFormAlert({ type: "error", text: "Please fix the highlighted fields and try again." });
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("https://agent-backend.solisinsurify.com/website/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "*/*" },
        body: JSON.stringify({
          firstName: name,
          lastName: lastname,
          email,
          pincode,
          phone,
          insuranceType: selectedType,
          message: "",
        }),
      });

      const text = await res.text();
      const maybeJson = (() => {
        try { return JSON.parse(text); } catch { return null; }
      })();

      if (!res.ok) {
        const serverMsg =
          (maybeJson && (maybeJson.message || maybeJson.error)) || text || "Submission failed.";
        throw new Error(serverMsg);
      }

      // Success UI
      setFormAlert({ type: "success", text: "Form submitted successfully! We’ll contact you shortly." });
      setErrors({});
      setSelectedType("");
      setName("");
      setLastName("");
      setPhone("");
      setEmail("");
      setPincode("");
    } catch (err: any) {
      setFormAlert({ type: "error", text: err?.message || "Submission failed. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Helpers to clear an individual field error on change
  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Insurance Enquiry Form</h2>
          <p className="text-gray-600 mx-auto text-center">
            Answer a few simple questions to discover the insurance coverage that best fits your needs and budget.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            {formAlert && (
              <div
                role="alert"
                className={`mb-6 rounded-lg border px-4 py-3 ${
                  formAlert.type === "error"
                    ? "border-red-300 bg-red-50 text-red-700"
                    : "border-green-300 bg-green-50 text-green-700"
                }`}
              >
                {formAlert.text}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Insurance Type */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Insurance Type</label>
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(prev => !prev)}
                    
                    className={`w-full bg-white border rounded-lg px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-[#2D3691] cursor-pointer flex justify-between items-center ${
                      errors.selectedType ? "border-red-500" : "border-gray-300"
                    } ${selectedType ? "text-gray-600" : "text-gray-400"}`}
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen}
                    aria-invalid={!!errors.selectedType}
                    aria-describedby={errors.selectedType ? "insuranceType-error" : undefined}
                  >
                    <span>{selectedType || "Select Insurance"}</span>
                    {isDropdownOpen ? <FaChevronUp className="text-gray-300" /> : <FaChevronDown className="text-gray-300" />}
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                      <ul role="listbox">
                        {insuranceTypes.map(type => (
                          <li
                            key={type}
                            role="option"
                            aria-selected={selectedType === type}
                            className="text-gray-900 text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setSelectedType(type);
                              clearError("selectedType");
                               if (formAlert?.type === "error") setFormAlert(null); // <— add
                              setIsDropdownOpen(false);
                            }}
                          >
                            {type}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {errors.selectedType && (
                  <p id="insuranceType-error" className="mt-1 text-sm text-red-600">{errors.selectedType}</p>
                )}
              </div>

              {/* First Name */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">First Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => {
                    setName(e.target.value);
                    clearError("name");
                     if (formAlert?.type === "error") setFormAlert(null); // <— add
                  }}
                  placeholder="Enter First Name"
                  className={`text-gray-700 w-full bg-white border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "firstName-error" : undefined}
                />
                {errors.name && <p id="firstName-error" className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>

              {/* Last Name */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Last Name</label>
                <input
                  type="text"
                  value={lastname}
                  onChange={e => {
                    setLastName(e.target.value);
                    clearError("lastname");
                     if (formAlert?.type === "error") setFormAlert(null); // <— add
                  }}
                  placeholder="Enter Last Name"
                  className={`text-gray-700 w-full bg-white border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] ${
                    errors.lastname ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-invalid={!!errors.lastname}
                  aria-describedby={errors.lastname ? "lastName-error" : undefined}
                />
                {errors.lastname && <p id="lastName-error" className="mt-1 text-sm text-red-600">{errors.lastname}</p>}
              </div>

              {/* Pincode (optional) */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Pincode</label>
                <div className="relative">
                  <input
                    type="text"
                    value={pincode}
                    onChange={e => {
                      setPincode(e.target.value.replace(/\D/g, ""));
                      if (e.target.value.length <= 6) clearError("pincode");
                    }}
                    maxLength={6}
                    placeholder="Enter Pincode"
                    className={`text-gray-700 w-full bg-white border rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#2D3691] ${
                      errors.pincode ? "border-red-500" : "border-gray-300"
                    }`}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    aria-invalid={!!errors.pincode}
                    aria-describedby={errors.pincode ? "pincode-error" : undefined}
                  />
                </div>
                {errors.pincode && <p id="pincode-error" className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={e => {
                    setPhone(e.target.value.replace(/\D/g, ""));
                    clearError("phone");
                     if (formAlert?.type === "error") setFormAlert(null); // <— add
                  }}
                  maxLength={10}
                  placeholder="Enter Phone Number"
                  className={`text-gray-700 w-full bg-white border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
                {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Email ID</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    clearError("email");
                     if (formAlert?.type === "error") setFormAlert(null); // <— add
                  }}
                  placeholder="Enter Email ID"
                  className={`text-gray-700 w-full bg-white border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : <>Submit <FaArrowRight className="ml-2" /></>}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default InsuranceForm;