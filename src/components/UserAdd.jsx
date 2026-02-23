import { useState } from "react";

export const UserAdd = () => {
  const [users, setUsers] = useState({
    name: "",
    age: "",
    email: "",
  });

  const handleChange = (event) => {
    setUsers({ ...users, [event.target.name]: event.target.value });
  };

  const handleSubmit = async () => {
    const url = "http://localhost:3000/users";
    let response = await fetch(url, {
      method: "POST",
      body: JSON.stringify(users),
    });
    if (response) {
      alert("New User Added");
    }
  };

  console.log("usersdata", users);
  return (
    <>
      <h2>Add New USer</h2>
      <div style={{ textAlign: "center" }}>
        <input
          type="text"
          placeholder="Enter Name"
          name="name"
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter Age"
          name="age"
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter Email"
          name="email"
          onChange={handleChange}
        />
        <br />
        <br />
        <button onClick={handleSubmit}>Add User</button>
      </div>
    </>
  );
};
