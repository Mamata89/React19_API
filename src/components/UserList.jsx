import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export const UserList = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const url = "http://localhost:3000/users";
  useEffect(() => {
    setLoading(true);
    fetchData();
  }, []);

  async function fetchData() {
    let response = await fetch(url);
    response = await response.json();
    setUserData(response);
    setLoading(false);
  }

  const handleDelete = async (id) => {
    console.log("ID", id);
    let response = await fetch(`${url}/${id}`, {
      method: "DELETE",
    });
    response = await response.json();
    if (response) {
      alert("User Deleted");
    }
    fetchData();
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  console.log("data", userData);
  return (
    <>
      {!loading ? (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((user, index) => (
              // A unique 'key' prop is crucial for React to efficiently manage list items
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>
                  <button onClick={() => handleDelete(user.id)}>Delete</button>
                  <button onClick={() => handleEdit(user.id)}>Edit User</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        "Data Loading......"
      )}
    </>
  );
};
