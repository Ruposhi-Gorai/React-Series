import React, { useState } from "react";
import Form from "./Form";
import Table from "./Table";

export default function () {
  const [userData, setUserData] = useState([]);
  return (
    <>
      <Form userData={userData} setUserData={setUserData} />
      <Table userData={userData} setUserData={setUserData} />
    </>
  );
}
