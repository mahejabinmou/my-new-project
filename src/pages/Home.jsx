// import React, { useState } from "react";

// import { MdOutlineMailOutline } from "react-icons/md";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import CustomButton from "../components/ui/CustomButton/CustomButton";
// import Select from "react-select";
// import Modal from "../components/ui/Modal/Modal";
// import { Link } from "react-router-dom";
// const countryOptions = [
//   {
//     value: "+880",
//     label: (
//       <div className="flex items-center gap-2">
//         <img
//           src="https://flagcdn.com/w40/bd.png"
//           className="w-5 h-4"
//           alt="BD"
//         />
//         <span>Bangladesh +880</span>
//       </div>
//     ),
//   },
//   {
//     value: "+7",
//     label: (
//       <div className="flex items-center gap-2">
//         <img
//           src="https://flagcdn.com/w40/ru.png"
//           className="w-5 h-4"
//           alt="RU"
//         />
//         <span>Russia +7</span>
//       </div>
//     ),
//   },
//   {
//     value: "+1",
//     label: (
//       <div className="flex items-center gap-2">
//         <img
//           src="https://flagcdn.com/w40/us.png"
//           className="w-5 h-4"
//           alt="US"
//         />
//         <span>USA +1</span>
//       </div>
//     ),
//   },
// ];

// const Home = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [selectedCode, setSelectedCode] = useState(countryOptions[0]);
//   // const [isModalOpen, setIsModalOpen] = useState(false);

//   return (
//     <div className="flex flex-col   ">
//       <div className="h-[54px] w-[146px] mx-auto mt-[40px] mb-[105px]">
//         <img
//           src="/images/bbr.png"
//           alt="Logo"
//           className=" w-full h-full object-cover"
//         />
//       </div>

//       <div className="flex flex-col mx-[395px] mb-[199px] py-[32px] rounded-[16px] px-[24px] bg-[#1E1D2B] border  border-[#373737]">
//         <div className="text-center">
//           <h2 className="head  mb-[24px]">Try Mangomint for free</h2>
//           <p className="para mb-[16px] ">
//             See Mangomint in action instantly with pre-populated sample data. No
//             credit card required. Free for 30 days.
//           </p>
//         </div>
//         {/* space-y-4 */}
//         <form className="space-y-4">
//           {/* First and Last Name */}
//           <div className="flex gap-4">
//             <div className="w-1/2">
//               <label className="block formLabelText" htmlFor="firstName">
//                 First Name*
//               </label>
//               <input
//                 id="firstName"
//                 type="text"
//                 placeholder="FirstName"
//                 className="w-full  formInputText autofill-fix"
//               />
//             </div>
//             <div className="w-1/2">
//               <label className="block formLabelText" htmlFor="lastName">
//                 Last Name
//               </label>
//               <input
//                 id="lastName"
//                 type="text"
//                 placeholder="LastName"
//                 className="w-full  formInputText autofill-fix"
//               />
//             </div>
//           </div>
//           {/* Email */}

//           <div className="relative">
//             <label htmlFor="email" className="block formLabelText">
//               Email*
//             </label>
//             <input
//               id="email"
//               type="email"
//               placeholder="email"
//               className="w-full formInputText "
//             />
//             <MdOutlineMailOutline
//               className="absolute right-3 top-[45px] text-[#A5A5A5]  pointer-events-none"
//               size={20}
//             />
//           </div>

//           <div>
//             <label htmlFor="phone" className="block formLabelText">
//               Phone Number*
//             </label>
//             <div className="flex gap-2">
//               <div className="w-[35%]">
//                 <Select
//                   defaultValue={selectedCode}
//                   onChange={setSelectedCode}
//                   options={countryOptions}
//                   className="react-select-container"
//                   classNamePrefix="react-select"
//                   styles={{
//                     control: (base) => ({
//                       ...base,
//                       backgroundColor: "#070706",
//                       borderColor: "#373737",
//                       borderRadius: "12px",
//                       padding: "2px 0",
//                       color: "#F6F6F6",
//                     }),
//                     singleValue: (base) => ({
//                       ...base,
//                       color: "#F6F6F6",
//                     }),
//                     menu: (base) => ({
//                       ...base,
//                       backgroundColor: "#1e1e1e",
//                       color: "#fff",
//                     }),
//                   }}
//                 />
//               </div>
//               <input
//                 id="phone"
//                 type="tel"
//                 placeholder="PhoneNumber"
//                 className="w-[65%] formInputText autofill-fix"
//               />
//             </div>
//           </div>

//           {/* Passwords */}
//           <div className="flex gap-4">
//             {/* Password */}
//             <div className="w-1/2 relative">
//               <label htmlFor="password" className="block formLabelText">
//                 Password*
//               </label>
//               <input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Password"
//                 className="w-full formInputText "
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-[48px] text-[#A5A5A5]"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
//               </button>
//             </div>

//             {/* Confirm Password */}
//             <div className="w-1/2 relative">
//               <label htmlFor="confirmPassword" className="block formLabelText">
//                 Confirm Password*
//               </label>
//               <input
//                 id="confirmPassword"
//                 type={showConfirm ? "text" : "password"}
//                 placeholder="ConfirmPassword"
//                 className="w-full formInputText "
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-[48px] text-[#A5A5A5]"
//                 onClick={() => setShowConfirm(!showConfirm)}
//               >
//                 {showConfirm ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
//               </button>
//             </div>
//           </div>

//           {/* Step & Buttons */}
//           <div className="flex justify-between items-center pt-4">
//             <span className="text-sm text-[#8C5FF7]">Step 1 of 4</span>
//             <div className="space-x-2">
//               <CustomButton variant="secondary" type="button">
//                 Back
//               </CustomButton>

//               <Link to="/BussinesInputForm">
//                 <CustomButton variant="primary" type="button">
//                   Next
//                 </CustomButton>
//               </Link>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Home;

import React, { useState } from "react";

import { MdOutlineMailOutline } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import CustomButton from "../components/ui/CustomButton/CustomButton";
import Select from "react-select";
import ThemeMode from "../components/ui/ThemeMode/ThemeMode";

const countryOptions = [
  {
    value: "+880",
    label: (
      <div className="flex items-center gap-2">
        <img
          src="https://flagcdn.com/w40/bd.png"
          className="w-5 h-4"
          alt="BD"
        />
        <span>Bangladesh +880</span>
      </div>
    ),
  },
  {
    value: "+7",
    label: (
      <div className="flex items-center gap-2">
        <img
          src="https://flagcdn.com/w40/ru.png"
          className="w-5 h-4"
          alt="RU"
        />
        <span>Russia +7</span>
      </div>
    ),
  },
  {
    value: "+1",
    label: (
      <div className="flex items-center gap-2">
        <img
          src="https://flagcdn.com/w40/us.png"
          className="w-5 h-4"
          alt="US"
        />
        <span>USA +1</span>
      </div>
    ),
  },
];

const Home = ({ onNext }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedCode, setSelectedCode] = useState(countryOptions[0]);

  return (
    <div className="flex flex-col  p-4 ">
      <div className="flex justify-between items-center">
        <div className="h-[54px] w-[146px] mx-auto mt-[40px] mb-[105px]">
          <img
            src="/images/bbr.png"
            alt="Logo"
            className=" w-full h-full object-cover"
          />
        </div>
        <ThemeMode />
      </div>

      <div className="flex flex-col mx-[395px] mb-[199px] py-[32px] rounded-[16px] px-[24px] bg-bg-secondary border  border-[#373737]">
        <div className="text-center">
          <h2 className="head text-form-head mb-[24px]">
            Try Mangomint for free
          </h2>
          <p className="para mb-[16px] ">
            See Mangomint in action instantly with pre-populated sample data. No
            credit card required. Free for 30 days.
          </p>
        </div>
        {/* space-y-4 */}
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onNext?.();
          }}
        >
          {/* First and Last Name */}
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block formLabelText" htmlFor="firstName">
                First Name*
              </label>
              <input
                id="firstName"
                type="text"
                placeholder="FirstName"
                className="w-full  formInputText autofill-fix"
              />
            </div>
            <div className="w-1/2">
              <label className="block formLabelText" htmlFor="lastName">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                placeholder="LastName"
                className="w-full  formInputText autofill-fix"
              />
            </div>
          </div>
          {/* Email */}

          <div className="relative">
            <label htmlFor="email" className="block formLabelText">
              Email*
            </label>
            <input
              id="email"
              type="email"
              placeholder="email"
              className="w-full formInputText "
            />
            <MdOutlineMailOutline
              className="absolute right-3 top-[45px] text-[#A5A5A5]  pointer-events-none"
              size={20}
            />
          </div>

          <div>
            <label htmlFor="phone" className="block formLabelText">
              Phone Number*
            </label>
            <div className="flex gap-2">
              <div className="w-[35%]">
                <Select
                  defaultValue={selectedCode}
                  onChange={setSelectedCode}
                  options={countryOptions}
                  className="react-select-container"
                  classNamePrefix="react-select"
                  styles={{
                    control: (base) => ({
                      ...base,
                      backgroundColor: "#070706",
                      borderColor: "#373737",
                      borderRadius: "12px",
                      padding: "2px 0",
                      color: "#F6F6F6",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "#F6F6F6",
                    }),
                    menu: (base) => ({
                      ...base,
                      backgroundColor: "#1e1e1e",
                      color: "#fff",
                    }),
                  }}
                />
              </div>
              <input
                id="phone"
                type="tel"
                placeholder="PhoneNumber"
                className="w-[65%] formInputText autofill-fix"
              />
            </div>
          </div>

          {/* Passwords */}
          <div className="flex gap-4">
            {/* Password */}
            <div className="w-1/2 relative">
              <label htmlFor="password" className="block formLabelText">
                Password*
              </label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full formInputText "
              />
              <button
                type="button"
                className="absolute right-3 top-[48px] text-[#A5A5A5]"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="w-1/2 relative">
              <label htmlFor="confirmPassword" className="block formLabelText">
                Confirm Password*
              </label>
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="ConfirmPassword"
                className="w-full formInputText "
              />
              <button
                type="button"
                className="absolute right-3 top-[48px] text-[#A5A5A5]"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
          </div>

          {/* Step & Buttons */}
          <div className="flex justify-between items-center pt-4">
            <span className="text-sm text-[#8C5FF7]">Step 1 of 4</span>
            <div className="space-x-2">
              <CustomButton variant="secondary" type="button">
                Back
              </CustomButton>

              <CustomButton variant="primary" type="submit">
                Next
              </CustomButton>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Home;
