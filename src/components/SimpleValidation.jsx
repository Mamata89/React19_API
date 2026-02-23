import { useState } from "react";

export const SimpleValidationEx = () => {
  const [name, setName] = useState();
  const [password, setPassword] = useState();
  const [nameErr, setNameErr] = useState();
  const [passwordErr, setPasswordErr] = useState();

  const handleNameChange = () => {
    if (event.target.value.length > 5) {
      setNameErr("Please enter vlaid username,only 5 charcters are allowed");
    } else {
      setNameErr("");
    }
  };

  const handlePasswordChange = () => {
    const regex = /^[A-Z0-9]+$/i;
    if (regex.test(event.target.value)) {
      setPasswordErr("");
    } else {
      setPasswordErr(
        "Please enter vlaid password,only characters an numbers are allowed",
      );
    }
  };
  return (
    <>
      <div style={{ textAlign: "center", width: "800px", margin: "0px" }}>
        <input
          className={nameErr ? "error" : ""}
          type="text"
          placeholder="Enter Name"
          onChange={handleNameChange}
        />
        <span className="error-span">{nameErr && nameErr}</span>
        <br />
        <br />
        <input
          type="text"
          className={passwordErr ? "error" : ""}
          placeholder="Enter Password"
          onChange={handlePasswordChange}
        />
        <span className="error-span">{passwordErr && passwordErr}</span>
        <br />
        <br />
        <button disabled={nameErr || passwordErr}>Login</button>
      </div>
    </>
  );
};
