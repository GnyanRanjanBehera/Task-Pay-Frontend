import { Outlet } from "react-router";
import Navbar from "../../components/Navbar";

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