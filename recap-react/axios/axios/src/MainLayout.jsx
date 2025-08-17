import { Outlet } from "react-router";
import Footer from "./components/Footer";
import Nav from "./components/Nav";

const MainLayout = () => {
    return (
        <div>
            <Nav />
            <Outlet />
            <Footer />
        </div>
    );
};
export default MainLayout;