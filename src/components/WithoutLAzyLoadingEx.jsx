import { useState } from "react";
import { User } from "./User";

export const WithoutLazyLoadingEx = () => {
  const [load, setLoad] = useState(false);
  return (
    <>
      <h2>On load Page</h2>

      {load ? <User /> : null}

      <button onClick={() => setLoad(true)}>Load Page</button>
    </>
  );
};
