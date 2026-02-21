import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Education from "../pages/education/Education";
import Work from "../pages/work/Work";
import Projects from "../pages/projects/Projects";
import Contact from "../pages/contact/Contact";

const MainRoutes = () => {
  const routes = [
    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/education", element: <Education /> },
    { path: "/work", element: <Work /> },
    { path: "/projects", element: <Projects /> },
    { path: "/contact", element: <Contact /> },
  ];

  return (
    <Routes>
      {routes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
