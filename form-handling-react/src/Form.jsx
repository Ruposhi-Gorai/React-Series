import React, { useState } from "react";
import stateDatas from "./statesData";

export default function ({ userData, setUserData }) {
  const [states, setStates] = useState([]);
  // console.log(states);

  const changeStates = (e) => {
    const arr = [...states];
    const filterStates = stateDatas.filter((v, i) => {
      if (e.target.value === v.country_name) {
        return v;
      }
    });
    setStates(filterStates);
  };

  const formHandler = (e) => {
    e.preventDefault();
    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      mobile: e.target.mobile.value,
      country: e.target.country.value,
      state: e.target.state.value,
    };

    const finalData = [data, ...userData];

    setUserData(finalData);
    e.target.reset();
  };

  return (
    <>
      <div className="w-[500px] mx-auto">
        <h2 className="text-4xl text-center p-5 font-semibold">Basic Form</h2>
        <form id="" onSubmit={formHandler} autoComplete="off">
          <div className="mb-5 flex flex-col gap-2">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="border-1 p-2 rounded-[4px]"
            />
          </div>
          <div className="mb-5 flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="border-1 p-2 rounded-[4px]"
            />
          </div>
          <div className="mb-5 flex flex-col gap-2">
            <label htmlFor="mobile">Mobile Number</label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              required
              className="border-1 p-2 rounded-[4px]"
            />
          </div>
          <div className="mb-5 flex flex-col gap-2">
            <label htmlFor="country">Country</label>
            <select
              id="country"
              name="country"
              required
              className="border-1 p-2 rounded-[4px]"
              onChange={changeStates}
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="Canada">Canada</option>
              <option value="Austraila">Austraila</option>
            </select>
          </div>
          <div className="mb-5 flex flex-col gap-2">
            <label htmlFor="state">State</label>
            <select id="state" name="state" required className="border-1 p-2 rounded-[4px]">
              <option value="">Select State</option>
              {states.map((item, i) => {
                return (
                  <option value={item.name} key={i}>
                    {item.name}
                  </option>
                );
              })}
            </select>
          </div>
          <button
            type="submit"
            className="bg-blue-400 p-2 text-white font-semibold mx-auto block"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
