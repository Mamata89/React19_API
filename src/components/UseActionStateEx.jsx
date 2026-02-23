import { useActionState } from "react";

export const UseActionStateEx = () => {
  const handleLogin = (prevData, formData) => {
    let name = formData.get("name");
    let password = formData.get("password");
    // console.log("handle login cliked", name, password);
    const regex = /^[A-Z0-9]+$/i;
    if (!name || name.length > 5) {
      return {
        error: "Name cannot be empty or only 5 charcters are allowed",
        name,
        password,
      };
    } else if (!regex.test(password)) {
      return {
        error:
          "Please enter vlaid password,only characters an numbers are allowed",
        name,
        password,
      };
    } else {
      return { message: "Login Successfull" };
    }
  };

  const [data, action, pending] = useActionState(handleLogin);
  // console.log("data", data);
  return (
    <>
      <h2>Validation with useActionState in React Hooks</h2>
      {data?.message && <span style={{ color: "green" }}>{data?.message}</span>}
      {data?.error && <span style={{ color: "red" }}>{data?.error}</span>}
      <form action={action}>
        <input
          type="text"
          defaultValue={data?.name}
          name="name"
          placeholder="Enter Name"
        />

        <br />
        <br />
        <input
          type="password"
          defaultValue={data?.password}
          name="password"
          placeholder="Enter Password"
        />

        <br />
        <br />
        <button>Login</button>
      </form>
    </>
  );
};
