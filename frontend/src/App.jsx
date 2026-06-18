import { useState, useContext } from "react";
import TalkBoardAuth from "./components/TalkBoardAuth";
import Home from "./components/Home";
import { AuthContext } from "./context/AuthContext.jsx";
import { Routes, Route } from "react-router-dom";

import "./App.css";
import RoomPage from "./components/RoomPage.jsx";
import { useEffect } from "react";

function App() {
  const { fetchUser } = useContext(AuthContext);

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/auth" element={<TalkBoardAuth />} />

      <Route path="/room/:roomId" element={<RoomPage />} />
    </Routes>
  );
}

export default App;
