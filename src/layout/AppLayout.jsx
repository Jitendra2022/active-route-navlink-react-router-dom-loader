import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md h-12 flex items-center">
        <Header />
      </header>

      {/* Main Content */}
      <main className="pt-16 pb-16">
        <Outlet />
      </main>

      {/* Fixed Footer */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-gray-900 text-white h-12 flex items-center">
        <Footer />
      </footer>

    </div>
  );
};

export default Layout;
