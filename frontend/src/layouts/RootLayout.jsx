import { Outlet } from "react-router"
import Navbar from "../components/navbar"


function RootLayout(){

    return(
        <>
       
            <Navbar />
            <div className="w-full min-h-screen bg-[#0F172A]">
                <Outlet />
            </div>
        
        </>
    )

}

export default RootLayout