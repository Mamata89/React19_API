import { lazy, Suspense, useState } from "react";

const User = lazy(() =>
  import("./User").then((module) => ({ default: module.User })),
);
export const WithLazyLoading = () => {
  const [load, setLoad] = useState(false);
  return (
    <div>
      <h2>Lazy Load Page</h2>
      {load ? (
        <Suspense fallback={<h2>Loading.....</h2>}>
          <User />
        </Suspense>
      ) : null}

      <button onClick={() => setLoad(true)}>Load Page</button>
    </div>
  );
};
