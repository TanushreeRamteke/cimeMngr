import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home"
import Movies from "./Pages/Movies"
import Moviedetails from "./Pages/Moviedetails"
import SeatLayout from './Pages/SeatLayout'
import MyBooking from './Pages/MyBooking'
import Favourite from './Pages/Favourite'
import { Toaster } from 'react-hot-toast'
import Footer from './Components/Footer'
import Layout from "./Pages/Admin/Layout";

import  DashBoard  from './Pages/Admin/DashBoard.jsx';

import AddShow from "./Pages/Admin/AddShow";
import ListShow from "./Pages/Admin/ListShow";
import ListBooking from "./Pages/Admin/ListBooking";




function App() {
    const isAdminRoute = useLocation().pathname.startsWith('/admin')
    return (
        <>
            <Toaster />
            {!isAdminRoute && <Navbar />}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Movies" element={<Movies />} />
                <Route path="/Movies/:id" element={<Moviedetails />} />
                <Route path="/Movies/:id/:date" element={<SeatLayout />} />
                <Route path="/MyBooking" element={<MyBooking />} />
                <Route path="/Favourite" element={<Favourite />} />

                <Route path="/admin/*" element={<Layout />}>
                    <Route index element={<DashBoard />} />
                    <Route path="add-show" element={<AddShow />} />
                    <Route path="list-show" element={<ListShow />} />
                    <Route path="list-booking" element={<ListBooking />} />
                </Route>
                
            </Routes>
            {!isAdminRoute && <Footer />}
        </>
    )
}

export default App;