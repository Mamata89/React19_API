import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

export const UserEdit = () => {
  const [userData, setUserData] = useState({
    name: "",
    age: "",
    email: "",
  });
  const { id } = useParams();
  const url = `http://localhost:3000/users/${id}`;
  const navigate = useNavigate();
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    let response = await fetch(url);
    response = await response.json();
    setUserData({ ...userData, ...response });
  };

  const handleChange = () => {
    setUserData({ ...userData, [event.target.name]: event.target.value });
  };

  const handleUpdate = async () => {
    console.log("userdata", userData);

    let response = await fetch(url, {
      method: "PUT",
      body: JSON.stringify(userData),
    });
    response = await response.json();
    if (response) {
      alert("Updated Successfully");
      navigate("/");
    }
  };

  return (
    <>
      <h2>Edit USer</h2>
      <div style={{ textAlign: "center" }}>
        <input
          type="text"
          placeholder="Enter Name"
          name="name"
          value={userData.name}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter Age"
          name="age"
          value={userData.age}
          onChange={handleChange}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter Email"
          name="email"
          value={userData.email}
          onChange={handleChange}
        />
        <br />
        <br />
        <button onClick={handleUpdate}>Update User</button>
      </div>
    </>
  );
};
