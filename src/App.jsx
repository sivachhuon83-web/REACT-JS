import React, { useState } from "react";

function App() {
  const [form, setForm] = useState({
    username: "",
    dob: "",
    password: "",
    pob: "",
  });

  const [isSubmit, setIsSubmit] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmit(true);
  };
  const clearForm = () => {
    setIsSubmit(false);
    setForm({
      username: "",
      dob: "",
      password: "",
      pob: "",
    });
  };

  return (
    <div className="w-full min-h-screen bg-linear-to-r from-rose-500 via-cyan-500 to-fuchsia-400 flex justify-center items-center">
      <div className="w-md p-4 space-y-3">
        {/* form */}
        <div className="bg-white p-5 rounded-md shadow-md">
          <form className="space-y-3 w-full" onSubmit={handleSubmit}>
            <h2 className="text-xl text-center font-bold">Register Form</h2>

            {/* username */}
            <div>
              <label htmlFor="username" className="text-sm text-gray-600">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter username..."
                name="username"
                onChange={handleChange}
                value={form.username}
                className="py-1.5 px-2 rounded-sm w-full border border-gray-400 focus:outline-none focus:ring-1 ring-rose-400"
              />
            </div>

            {/* date of birth */}
            <div>
              <label htmlFor="dob" className="text-sm text-gray-600">
                Date of Birth
              </label>
              <input
                type="date"
                name="dob"
                onChange={handleChange}
                value={form.dob}
                className="py-1.5 px-2 rounded-sm w-full border border-gray-400 focus:outline-none focus:ring-1 ring-rose-400"
              />
            </div>

            {/* password */}
            <div>
              <label htmlFor="password" className="text-sm text-gray-600">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password..."
                name="password"
                value={form.password}
                onChange={handleChange}
                className="py-1.5 px-2 rounded-sm w-full border border-neutral-400 focus:outline-none focus:ring-1 ring-rose-400"
              />
            </div>

            {/* place of birth */}
            <div>
              <label htmlFor="pob" className="text-sm text-neutral-600">
                Place of Birth
              </label>
              <select
                name="pob"
                onChange={handleChange}
                value={form.pob}
                className="py-1.5 px-2 rounded-sm w-full border border-neutral-400 focus:outline-none focus:ring-1 ring-rose-400"
              >
                <option value="">Choose</option>
                <option value="PhnomPenh">PP</option>
                <option value="KompongThom">KPT</option>
                <option value="Siemreab">SR</option>
              </select>
            </div>

            {/* buttons */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearForm}
                className="w-1/2 px-6 py-2 text-white bg-rose-400 hover:bg-rose-500 transition-colors duration-300 cursor-pointer"
              >
                Clear
              </button>

              <button
                type="submit"
                className="w-1/2 px-6 py-2 text-white bg-blue-600 hover:bg-cyan-500 transition-colors duration-300 cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
        {isSubmit && (
          <div className="bg-white p-5 rounded-md shadow-md">
            <h3 className="text-center text-xl font-bold text-emerald-400 font-mono">
              Result
            </h3>

            <h4>Username : {form.username}</h4>
            <h4>Date of Birth : {form.dob}</h4>
            <h4>Password : {form.password}</h4>
            <h4>Place of Birth : {form.pob}</h4>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
