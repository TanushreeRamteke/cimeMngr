import React, { useState } from "react"
import BookingData from '../assets/BookingData.json'
import { useEffect } from "react"
import LoadingAnimation from "../Components/LoadingAmination"
import BlurCircle from "../Components/BlurCircle"
import { data } from "../assets/data.json"
import { dateFormat } from "../assets/dateFormat"
import { Button } from "bootstrap"
const MyBooking = () => {
    const currency = import.meta.env.VITE_CURRENCY

    const [booking, setBooking] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [amount, setamount] = useState([])

    const getMyBooking = async () => {
        setBooking(data)
        setamount(BookingData)
        setIsLoading(false)
    }

    useEffect(() => {
        getMyBooking()
        console.log(booking, "booking")
        console.log(amount, "amount")
        console.log(BookingData)
    }, [])

    return !isLoading ? (
        <div className="relative  px-6 md:px-16 lg:px-40 pt-30 md:pt-40 min-h-[80vh]">
            <BlurCircle top="100px" left="100px" />
            <div>
                <BlurCircle top="300px" left="600px" />
            </div>
            <h1 className="text-lg font-semibold mb-4">My Bookings</h1>


            {booking.slice(0, 3).map((item, index) => (
                <div key={index} className="flex flex-col md:flex-row justify-between bg-primary/8 border 
                border-primary/20 rounded-lg mt-4 p-2 max-w-3xl">
                    <div className="flex flex-col md:flex-row">
                        <img src={item.poster_path} className="md:max-w-45 aspect-video h-50 object-cover object-bottom rounded" />
                        <div className="flex flex-col p-4">
                            <p className=" text-lg font-semibold">{item.original_title}</p>
                            <p className="text-gray-400 text-sm">{dateFormat(item.created_at)}</p>
                        </div>
                    </div>

                    <div className=" flex flex-col md:items-end md:text-right justify-between p-4 ">
                        <div className="flex items-center gap-4">
                            {amount.slice(0,1).map((item, index) => (
                                <div>
                                    <p key={index} className="text-2xl font-semibold mb-3">{item.tickets.total_price}</p>
                                    <p className="text-sm"><span className="text-gray-400"> total Tickets : {item.tickets.regular}</span></p>

                                    <p className="text-sm">
                                        <span className="text-gray-400">
                                            Seat No :{' '}
                                            {item.seats.map((seat, i) => (
                                                <span key={i}>
                                                    {seat.seat_number}
                                                    {i < item.seats.length - 1 ? ', ' : ''}
                                                </span>
                                            ))}
                                        </span>
                                    </p>




                                </div>
                            ))}

                        </div>
                        {!item.isPaid && <button className=" bg-primary px-4 py-1.5 mb-3 text-sm rounded-full font-medium cursor-pointer">Pay Now</button>}

                    </div>
                </div>
            ))}
        </div>
    ) : <LoadingAnimation />
}

export default MyBooking