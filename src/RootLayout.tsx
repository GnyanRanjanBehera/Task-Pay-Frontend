import { Outlet } from "react-router";
import Navbar from "./components/layout/Navbar";

function RootLayout() {
    return (
        <div>
            <div>
                <Navbar />
                <Outlet />
            </div>
        </div>
    );
}

export default RootLayout;