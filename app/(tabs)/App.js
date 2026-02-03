import { StatusBar } from "react-native";
import Login from "./index"; // This assumes index.tsx is in the same folder

export default function App() {
  return (
    <>
      {/* This makes the top battery/clock bar look nice */}
      <StatusBar barStyle="dark-content" />

      {/* This renders your Login component */}
      <Login />
    </>
  );
}
