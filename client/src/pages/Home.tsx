import React, { useEffect, useState } from "react";
import api from "@/services/api";

const Home = () => {
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    handleVerifyUser();
  }, []);

  const handleVerifyUser = async () => {
    try {
      const response = await api.get("/user");
      setMessage(response.data.username);
    } catch (err: any) {
      setMessage(err.response.data.message);
    }
  };

  return <div>Welcome {message}</div>;
};

export default Home;
