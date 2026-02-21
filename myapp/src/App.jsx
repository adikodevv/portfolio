import React from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import MainRoutes from "./routes/MainRoutes";

const App = () => {
  return (
    <div className="appShell">
      <Header />
      <main className="appMain">
        <MainRoutes />
      </main>
      <Footer />
    </div>
  );
};

export default App;
