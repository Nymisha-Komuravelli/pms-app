import GenerateOtp from "@/components/auth/GenerateOtp";
import HomeLayout from "@/components/ui/layouts/HomeLayout";
import UserLayout from "@/components/ui/layouts/UserLayout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Projects from "@/pages/Projects";
import Signup from "@/pages/Signup";
import { Route, Routes } from "react-router-dom";

const AppRoutes = () => (
  <Routes>
    <Route element={<UserLayout />}>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/generate-otp" element={<GenerateOtp />} />
    </Route>
    <Route element={<HomeLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
    </Route>
  </Routes>
);

export default AppRoutes;
