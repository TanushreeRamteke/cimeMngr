import { ChartLineIcon, CircleDollarSignIcon, PlayCircleIcon, StarIcon, UsersIcon } from "lucide-react"
import { useEffect, useState } from "react"

import data from '../../assets/data.json'
import dummydata from '../../assets/dummydata.json'
import Title from "../../Components/Title"
import LoadingAnimation from "../../Components/LoadingAmination"
import BlurCircle from "../../Components/BlurCircle"
import { dateFormat } from "../../assets/dateFormat"


const DashBoard = () => {

    const currency = import.meta.env.VITE_CURRENCY

    const [dashboardData, setdashboardData] = useState([{
        totalBookings: 0,
        totalRevenue: 0,
        activeShows: [],
        totalUsers: 0
    }])

    const [loading, setloading] = useState(true)
    const [dataSh, setData] = useState([])

    const dashboardCards = [
        { title: "Total Booking", value: dashboardData[0].totalBookings || "0", icon: ChartLineIcon },
        { title: "Total Revenue", value: currency + dashboardData[0].totalRevenue || "0", icon: CircleDollarSignIcon },
        { title: "Active Shows", value: dashboardData[0].activeShows.length || "0", icon: PlayCircleIcon },
        { title: "Total User", value: dashboardData[0].totalUsers || "0", icon: UsersIcon }
    ]


    const fetchDashboardData = async () => {
        setdashboardData(dummydata)
        setData(data)
        setloading(false)
    }



    useEffect(() => {
        fetchDashboardData()
    }, []);

    return !loading ? (
        <>
            <div>
                <Title text1="Admin" text2="Dashboard" />

                <div className="relative flex flex-wrap gap-4 mt-6">
                    <BlurCircle top="-90px" left="-0" />
                    <div className="flex gap-4 w-full ">
                        {dashboardCards.map((card, index) => (
                            <div key={index} className="flex items-center justify-between px-4 py-3 bg-primary/10 
                        border border-primary/20 rounded-md w-50 mt-5">
                                <div>
                                    <h1 className="text-sm">{card.title}</h1>
                                    <p className="text-xl font-medium mt-1">{card.value}</p>
                                </div>
                                <card.icon className="w-6 h-6" />
                            </div>

                        ))}
                    </div>
                </div>


                <p className="mt-10 text-lg font-medium">Active Shows</p>
                <div className="flex flex-wrap gap-10 mt-5 max-w-5xl w-full h-auto">
                     <BlurCircle top="220px" left="230px" />
                    {data.data.slice(0,4).map((data,index) => (
                        <div key={index} className="w-58 rounded-lg overflow-hidden h-full pb-3 bg-primary/10 
                                border-primary/20 hover:-translate-y-1 transition duration-300 ">
                               <img src={data.poster_path} alt="" className="h-60 w-60 object-cover" />
                                <p className="font-medium p-2 truncate">{data.original_title}</p>
                                 <div className="flex items-center justify-between px-2 ">
                                    <p className="text-lg font-medium"> {currency}{data.showPrice}</p>
                                    <p className="flex items-center gap-1 text-sm text-gray-400 mt-1 pr-1">
                                         <StarIcon className="w-4 h-4 text-primary fill-primary"/>
                                           {data.vote_average}
                                     </p>
                                 </div>
                                 <p className="px-2 pt-2 text-sm text-gray-500">{dateFormat(data.created_at)}</p>
                        </div>
                    ))}
                </div>




            </div>

        </>
        

    ) : <LoadingAnimation />

}

export default DashBoard