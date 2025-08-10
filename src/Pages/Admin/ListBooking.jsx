import { useEffect, useState } from "react";
import LoadingAnimation from "../../Components/LoadingAmination";
import Title from "../../Components/Title";
import { dateFormat } from "../../assets/dateFormat";
import {data} from '../../assets/data.json'

const ListBooking =()=>{
    const currency = import.meta.env.VITE_CURRENCY

    const [booking, setBooking] = useState([]);
        const [loading, setIsLoading] = useState(true)

        const getAllBooking = async()=>{
             setBooking(data)
             setIsLoading(false)
        }



        useEffect(()=>{
            getAllBooking()

        },[])
         return (
            <>
             <div>
                <Title text1="List" text2="Booking"/>
                <div className="max-w-4xl overflow-x-auto mt-10">
                  <table className="w-full border-collapse rounded-md overflow-hidden text-nowrap"> 
                    <thead>
                    <tr className="bg-primary/20 text-left text-white ">
                       <th className="p-2 font-medium px-10">User Name</th>
                        <th className="p-2 font-medium px-10">Movie Name</th>
                         <th className="p-2 font-medium px-10">Show Time</th>
                          <th className="p-2 font-medium px-10">Seat</th>
                         <th className="p-2 font-medium px-10">Amount</th>
                    </tr> 
                    </thead>
                    <tbody className="text-sm font-light">
                      {booking.slice(0,2).map((item,index)=>(
                        <tr key={index} className=" border-b border-primary/20 bg-primary/15 even:bg-primary/10">
                           <td className="p-2 min-w-45 pl-10">{item.username}</td>
                          <td className="p-2 min-w-45 pl-2">{item.original_title}</td>
                          <td className="p-2 min-w-45 pl-5">{dateFormat(item.created_at)}</td>
                          
                          <td className="p-2 min-w-45 pl-10">{Object.keys(item.bookedseats).map(seat =>item.bookedseats[seat]).join(", ")}</td>
                          <td className="p-2 min-w-45 pl-10"> {currency}{item.showPrice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
             </div>
            </>
         )
}

export default ListBooking