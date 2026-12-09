
import { useDispatch, useSelector } from "react-redux";

import {
  startLoading,
  stopLoading,
  setLoadingError,
} from "./features/loader/loaderSlice";

import { setUsers } from "./features/user/userSlice";

import Loader from "./components/Loader";

function App() {

  const dispatch = useDispatch();

  // Get users from Redux store
  const users = useSelector(
    (state) => state.users.users
  );

  // API Calling Function
  const getUsers = async () => {

    // Start Global Loading
    dispatch(startLoading());

    try {

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      // Store API response in Redux
      dispatch(setUsers(data));

    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : "An unexpected error occurred while loading users.";
      dispatch(setLoadingError(message));
      console.error("API Error:", error);
    } finally {

      // Stop Global Loading
      dispatch(stopLoading());

    }

  };

  return (
    <div className="App">

      {/* Global Loader */}
      <Loader />

      <h1>Redux Toolkit Global Loading</h1>

      <button onClick={getUsers}>
        Get Users
      </button>

      {/* Display Users */}
      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
