import React from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader } from "../card";

const UserLayout = () => {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="h-screen grid grid-cols-3 items-center">
      <div className="col-span-1 col-start-2">
        <Card>
          <CardContent className="pt-6">
            <Outlet />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserLayout;
