import { useEffect, useState } from "react";

export const FetchData = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchData();
  }, []);

  async function fetchData() {
    const url = "http://localhost:3000/users";
    let response = await fetch(url);
    response = await response.json();
    setUserData(response);
    setLoading(false);
  }

  console.log("data", userData);
  return (
    <>
      <h2>Users List</h2>
      <ul className="user-list user-list-head">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
      </ul>
      {!loading
        ? userData.map((user) => (
            <ul className="user-list" key={user.name}>
              <li>{user.name}</li>
              <li className="">{user.age}</li>
              <li className="">{user.email}</li>
            </ul>
          ))
        : "Data Loading.."}
    </>
  );
};
