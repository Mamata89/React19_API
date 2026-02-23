import { Suspense, use } from "react";

const fetchData = () =>
  fetch("https://dummyjson.com/users").then((response) => response.json());
// console.log("response", fetchData());

const usersList = fetchData();

export const UseApiEx = () => {
  return (
    <>
      <h2>use API example</h2>
      <Suspense fallback={<p>Loading...........</p>}>
        <UsersList usersList={usersList} />
      </Suspense>
    </>
  );
};

const UsersList = ({ usersList }) => {
  //   console.log("usersList", usersList);
  const usersDeatils = use(usersList);
  //   console.log("usersList", usersDeatils.users);
  return (
    <>
      <h2>Users Listr</h2>
      {usersDeatils?.users.map((user) => (
        <h4>{user.firstName}</h4>
      ))}
    </>
  );
};
