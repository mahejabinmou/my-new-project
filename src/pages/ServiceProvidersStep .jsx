// import React from "react";
// import CustomButton from "../components/ui/CustomButton/CustomButton";

// const ServiceProvidersStep = ({
//   onBack,
//   onSubmit,
//   selectedOption,
//   setSelectedOption,
// }) => {
//   const options = [
//     { id: "just-me", label: "Just Me", value: "1", description: "1" },
//     { id: "small", label: "Small", value: "2-4", description: "2-4" },
//     { id: "medium", label: "Medium", value: "5-8", description: "5-8" },
//     { id: "large", label: "Large", value: "10+", description: "10+" },
//   ];

//   return (
//     <div className="flex flex-col">
//       <div className="h-[54px] w-[146px] mx-auto mt-[40px] mb-[105px]">
//         <img
//           src="/images/bbr.png"
//           alt="Logo"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       <div className="flex flex-col mx-[395px] mb-[199px] py-[32px] rounded-[16px] px-[24px] bg-[#1E1D2B] border border-[#373737]">
//         <div className="text-center mb-8">
//           <h2 className="head mb-2">How many Service Providers do you have?</h2>
//           <p className="para text-[#A5A5A5]">
//             Select the option that best describes your business size
//           </p>
//         </div>

//         <div className="grid gap-4 mb-8">
//           {options.map((option) => (
//             <button
//               key={option.id}
//               type="button"
//               onClick={() => setSelectedOption(option.value)}
//               className={`border rounded-[12px] p-4 text-left transition-all ${
//                 selectedOption === option.value
//                   ? "border-[#8C5FF7] bg-[#8C5FF7]/10"
//                   : "border-[#373737] hover:border-[#8C5FF7]/50"
//               }`}
//             >
//               <div className="flex justify-between items-center">
//                 <div>
//                   <h3 className="text-lg font-medium">{option.label}</h3>
//                   <p className="text-sm text-[#A5A5A5]">{option.description}</p>
//                 </div>
//                 {selectedOption === option.value && (
//                   <div className="w-5 h-5 rounded-full bg-[#8C5FF7] flex items-center justify-center">
//                     <svg
//                       width="12"
//                       height="9"
//                       viewBox="0 0 12 9"
//                       fill="none"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         d="M1 4L4.5 7.5L11 1"
//                         stroke="white"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                       />
//                     </svg>
//                   </div>
//                 )}
//               </div>
//             </button>
//           ))}
//         </div>

//         <div className="flex justify-between items-center pt-4 border-t border-[#373737]">
//           <span className="text-sm text-[#8C5FF7]">Step 4 of 4</span>
//           <div className="space-x-2">
//             <CustomButton variant="secondary" type="button" onClick={onBack}>
//               Back
//             </CustomButton>
//             <CustomButton
//               variant="primary"
//               type="button"
//               onClick={onSubmit}
//               disabled={!selectedOption}
//             >
//               Submit
//             </CustomButton>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ServiceProvidersStep;

import React from "react";
import CustomButton from "../components/ui/CustomButton/CustomButton";

const ServiceProvidersStep = ({ onBack, onSubmit }) => {
  const [selectedOption, setSelectedOption] = React.useState(null);

  const providerOptions = [
    {
      id: 1,
      title: "Just Me",
      count: "1",
    },
    {
      id: 2,
      title: "Medium",
      count: "5-15",
    },
    {
      id: 3,
      title: "Small",
      count: "2-4",
    },
    {
      id: 4,
      title: "Large",
      count: "16+",
    },
  ];

  // Function to determine number of circles based on title
  const getCircleCount = (title) => {
    switch (title) {
      case "Just Me":
        return 1;
      case "Medium":
        return 8;
      case "Small":
        return 3;
      case "Large":
        return 28;
      default:
        return 1;
    }
  };

  // Component to render multiple circles
  const renderCircles = (count, isSelected) => {
    return Array.from({ length: count }).map((_, index) => (
      <div
        key={index}
        className={`
          w-4 h-4 rounded-full  mt-[10px]
          ${isSelected ? " bg-[#F2D4F9]" : "bg-[#A5A5A5]"}
          ${index > 0 ? "" : ""}
        `}
      >
        {isSelected && <div className="w-4 h-4 rounded-full  "></div>}
      </div>
    ));
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#121218]">
      {/* Header Logo */}
      <div className="h-[54px] w-[146px] mx-auto mt-[40px] mb-[105px]">
        <img
          src="/images/bbr.png"
          alt="Logo"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Form Container */}
      <div className="mx-auto w-full max-w-2xl px-4">
        <div className="bg-[#1E1D2B] border border-[#373737] rounded-2xl p-6">
          {/* Title Section */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              How many Service Providers do you have?
            </h2>
            <p className="text-[#A5A5A5]">
              Select the option that best describes your business
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {providerOptions.map((option) => {
              const isSelected = selectedOption === option.id;
              const circleCount = getCircleCount(option.title);

              return (
                <div
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`
                     border h-[290px] rounded-lg cursor-pointer transition-all flex flex-col  justify-center items-center
                    ${
                      isSelected
                        ? "border-[#8C5FF7] bg-[#070706]"
                        : "border-[#373737] hover:border-[#8C5FF7] bg-[#1E1D2B]"
                    }
                  `}
                >
                  <div>
                    {option.title && (
                      <h3 className="text-white py-[10px]">{option.title}</h3>
                    )}
                    <p className="text-[#A5A5A5]">{option.count}</p>
                  </div>

                  {/* Dynamic Circles */}
                  <div className="grid grid-cols-7  gap-[10px]">
                    {renderCircles(circleCount, isSelected)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Navigation */}
          <div className="flex justify-between items-center pt-4 border-t border-[#373737]">
            <span className="text-sm text-[#8C5FF7]">Step 4 of 4</span>
            <div className="flex gap-2">
              <CustomButton variant="secondary" onClick={onBack}>
                Back
              </CustomButton>
              <CustomButton
                variant="primary"
                onClick={onSubmit}
                disabled={!selectedOption}
              >
                Submit
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceProvidersStep;
