import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

const MainLayout = () => {
    return (
        <div className="font-sans bg-base-200">
            <Navbar />
            <div className="min-h-[calc(100vh-250px)]">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default MainLayout;