import { useReducer } from "react";

const emptyData = {
  name: "",
  password: "",
  email: "",
  city: "",
  address: "",
};

const reducer = (data, action) => {
  //   console.log("data", data, action, [action.type], action.value);
  return { ...data, [action.type]: action.value }; // name:"action.value"
};

export const UseReducerHookEx = () => {
  const [state, dispatch] = useReducer(reducer, emptyData);
  //   console.log("statea", state);
  return (
    <>
      <input
        type="text"
        // name="name"
        onChange={(event) =>
          dispatch({ value: event.target.value, type: "name" })
        }
        placeholder="Enter Name"
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter password"
        onChange={(event) =>
          dispatch({ value: event.target.value, type: "password" })
        }
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter email"
        onChange={(event) =>
          dispatch({ value: event.target.value, type: "email" })
        }
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter city"
        onChange={(event) =>
          dispatch({ value: event.target.value, type: "city" })
        }
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter Address"
        onChange={(event) =>
          dispatch({ value: event.target.value, type: "address" })
        }
      />
      <br />
      <br />
      <button onClick={() => console.log("state", state)}>Add Details</button>
    </>
  );
};
