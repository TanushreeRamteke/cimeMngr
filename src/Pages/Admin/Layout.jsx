import { Outlet } from "react-router"
import AdminNavbar from "../../Components/AdminNavbar"
import AdminSideBar from "../../Components/AdminSideBar"

const Layout =()=>{
         return(
            <>
            <AdminNavbar/>
            <div className="flex">
                <AdminSideBar/>
                <div className="flex px-4 py-10 md:px-10 h-[calc(100vh-64px)] overflow-y-auto ">
                    <Outlet/>
                </div>
            </div>
            </>
         )
}

export default Layout