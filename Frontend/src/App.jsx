import { useEffect } from "react"; // Added to handle startup loading
import { useDispatch } from "react-redux"; // Added to trigger the thunk
import { fetchItemsFromDb } from "./Redux/Slice"; // Import database action thunk

import "./App.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Items from "./components/Items";
import Details from "./components/Details";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const dispatch = useDispatch();

  // MECHANISM: Automatically loads all passwords from your MongoDB backend on startup
  useEffect(() => {
    dispatch(fetchItemsFromDb());
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <Items />
        <Details />
      </div>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  );
}

export default App;