import React, { useState } from "react";

export default function ({ userData, setUserData }) {
  const deleteRow = (ind) => {
    const updatedData = [...userData];
    updatedData.splice(ind, 1);
    setUserData(updatedData);
    console.log(userData);
  };
  return (
    <>
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-center py-5">User Data</h2>
        <table
          id="data-table"
          border={1}
          className="table-fixed border-1 w-[1500px] mx-auto"
        >
          <thead>
            <tr className="border-1">
              <th className="border border-black p-2">ID</th>
              <th className="border border-black p-2">Name</th>
              <th className="border border-black p-2">Email</th>
              <th className="border border-black p-2">Mobile</th>
              <th className="border border-black p-2">Country</th>
              <th className="border border-black p-2">State</th>
              <th className="border border-black p-2">Delete</th>
            </tr>
          </thead>
          <tbody id="fetch-data">
            {userData.length > 0 ? (
              userData.map((value, ind) => {
                return (
                  <tr key={ind}>
                    <td className="border border-black p-2">{ind + 1}</td>
                    <td className="border border-black p-2">{value.name}</td>
                    <td className="border border-black p-2">{value.email}</td>
                    <td className="border border-black p-2">{value.mobile}</td>
                    <td className="border border-black p-2">{value.country}</td>
                    <td className="border border-black p-2">{value.state}</td>
                    <td className="border border-black p-2">
                      <button
                        className="btn bg-red-500 p-2 text-white font-semibold ms-15 rounded-[8px] cursor-pointer"
                        onClick={() => deleteRow(ind)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="text-2xl text-center font-semibold p-5"
                >
                  No Records Found !!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
