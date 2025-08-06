import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import Select from "react-select";
import Layout from "../layouts/Layout";

const countryOptions = [
  // Your country options
];

const Home = ({ onNext }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedCode, setSelectedCode] = useState(countryOptions[0]);

  return (
    <Layout
      step={1}
      onNext={onNext}
      title="Try Mangomint for free"
      subtitle="See Mangomint in action instantly with pre-populated sample data. No credit card required. Free for 30 days."
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onNext?.();
        }}
      >
        {/* Your form fields here */}
        <div className="flex gap-4">
          {/* First and Last Name */}
          <div className="w-1/2">
            <label htmlFor="firstName" className="block formLabelText">
              First Name*
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="FirstName"
              className="w-full formInputText autofill-fix"
            />
          </div>
          <div className="w-1/2">
            <label htmlFor="lastName" className="block formLabelText">
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="LastName"
              className="w-full formInputText autofill-fix"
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
            className="w-full formInputText"
          />
          <MdOutlineMailOutline
            className="absolute right-3 top-[45px] text-[#A5A5A5] pointer-events-none"
            size={20}
          />
        </div>

        {/* Phone Number */}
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
          <div className="w-1/2 relative">
            <label htmlFor="password" className="block formLabelText">
              Password*
            </label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full formInputText"
            />
            <button
              type="button"
              className="absolute right-3 top-[48px] text-[#A5A5A5]"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>
          </div>

          <div className="w-1/2 relative">
            <label htmlFor="confirmPassword" className="block formLabelText">
              Confirm Password*
            </label>
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              placeholder="ConfirmPassword"
              className="w-full formInputText"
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
      </form>
    </Layout>
  );
};

export default Home;
