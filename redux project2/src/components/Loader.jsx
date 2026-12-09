
import { useDispatch, useSelector } from "react-redux";
import { clearLoadingError } from "../features/loader/loaderSlice";
import "./loder.css";

const Loader = () => {
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.loader);

  if (!isLoading && !error) return null;

  return (
    <div className="loader-overlay" role={isLoading ? "status" : "alert"}>
      {isLoading ? (
        <>
          <div className="spinner" aria-hidden="true"></div>
          <h3>Please Wait...</h3>
        </>
      ) : (
        <>
          <h3>Loading failed</h3>
          <p>{error}</p>
          <button onClick={() => dispatch(clearLoadingError())}>
            Dismiss
          </button>
        </>
      )}
    </div>
  );
};

export default Loader;
