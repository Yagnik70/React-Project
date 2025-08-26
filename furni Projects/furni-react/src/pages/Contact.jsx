import { useState } from "react";
import { IoCall } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";
import { FaMapMarkerAlt } from "react-icons/fa";
export default function ContactForm() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  function validateAll(v) {
    const er = { firstName: "", lastName: "", email: "", message: "" };

    if (!v.firstName.trim()) er.firstName = "First name required";
    if (!v.lastName.trim()) er.lastName = "Last name required";

    if (!v.email.trim()) er.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
      er.email = "Invalid email";

    if (!v.message.trim()) er.message = "Message required";

    return er;
  }

  function handleChange(e) {
    const { id, value } = e.target;
    setValues((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: "" }));
  }

  function handleBlur(e) {
    const { id, value } = e.target;
    const er = validateAll({ ...values, [id]: value });
    setErrors((prev) => ({ ...prev, [id]: er[id] }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const er = validateAll(values);
    const hasError = Object.values(er).some(Boolean);
    if (hasError) {
      setErrors(er);
      return;
    }
    alert("Form submitted!");

    setValues({ firstName: "", lastName: "", email: "", message: "" });
    setErrors({ firstName: "", lastName: "", email: "", message: "" });
  }

  return (
    <>
      <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-10 md:gap-20 py-10">
        {/* Address */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4">
          <div className="h-12 w-12 bg-[#3B5D50] flex justify-center items-center text-white rounded-md">
            <FaMapMarkerAlt />
          </div>
          <div className="text-center sm:text-left">
            43 Raymouth Rd. Baltemoer,
            <br /> London 3910
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4">
          <div className="h-12 w-12 bg-[#3B5D50] flex justify-center items-center text-white rounded-md">
            <IoIosMail />
          </div>
          <div className="text-center sm:text-left">info@yourdomain.com</div>
        </div>

        {/* Phone */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4">
          <div className="h-12 w-12 bg-[#3B5D50] flex justify-center items-center text-white rounded-md">
            <IoCall />
          </div>
          <div className="text-center sm:text-left">+1 294 3925 3939</div>
        </div>
      </div>

      <div className="flex justify-center items-center py-10 px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-4xl bg-white p-6 rounded-lg shadow-md"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="firstName" className="text-sm font-medium">
                First name
              </label>
              <input
                type="text"
                id="firstName"
                value={errors.firstName ? "" : values.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={errors.firstName || "Enter first name"}
                className={`w-full border mt-1 pl-3 py-2 rounded-lg outline-none ${
                  errors.firstName
                    ? "border-red-500 placeholder-red-500"
                    : "border-gray-300" 
                      
                }`}
              />
            </div>

            <div>
              <label htmlFor="lastName" className="text-sm font-medium">
                Last name
              </label>
              <input
                type="text"
                id="lastName"
                value={errors.lastName ? "" : values.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={errors.lastName || "Enter last name"}
                aria-invalid={!!errors.lastName}
                className={`w-full border mt-1 pl-3 py-2 rounded-lg outline-none ${
                  errors.lastName
                    ? "border-red-500 placeholder-red-500"
                    : "border-gray-300"
                }`}
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="email" className="text-sm font-medium">
              Email address
            </label>
            <input
              type="email"
              id="email"
              value={errors.email ? "" : values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={errors.email || "Enter email"}
              aria-invalid={!!errors.email}
              className={`w-full border mt-1 pl-3 py-2 rounded-lg outline-none ${
                errors.email
                  ? "border-red-500 placeholder-red-500"
                  : "border-gray-300"
              }`}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              rows="6"
              value={errors.message ? "" : values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={errors.message || "Write your message..."}
              aria-invalid={!!errors.message}
              className={`w-full border mt-1 pl-3 py-2 rounded-lg outline-none ${
                errors.message
                  ? "border-red-500 placeholder-red-500"
                  : "border-gray-300"
              }`}
            ></textarea>
          </div>

          <button
            type="submit"
            className="mt-6 bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}
