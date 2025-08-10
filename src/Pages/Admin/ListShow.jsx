import { useEffect, useState } from "react"
import data from '../../assets/data.json'
import LoadingAnimation from "../../Components/LoadingAmination";
import Title from "../../Components/Title";
import { dateFormat } from "../../assets/dateFormat";

const ListShow = () => {
    const currency = import.meta.env.VITE_CURRENCY

    const [shows, setShows] = useState([]);
    const [loading, setLoading] = useState(true)


    const getAllShows = async () => {
        try {
            setShows([{
                movie: data[0],
                showDateTime: "2025-06-30T02:30:00.000Z",
                showPrice: 59,
                occupiedSeats: {
                    A1: "user_1",
                    B1: "user_2",
                    C1: "user_3",
                }
            }]);
            setLoading(false);
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => {
        getAllShows();
    }, [])

    return !loading ? (
        <>
            <div>
                <Title text1="List" text2="Shows" />
                <div className="max-w-4xl mt-10 overflow-x-auto">
                    <table className="w-full border-collapse rounded-md overflow-hidden 
                text-nowrap">
                        <thead>
                            <tr className="bg-primary/20 text-left text-white">
                                <th className="p-2 font-medium px-10">Movie Name</th>
                                <th className="p-2 font-medium px-10">Show Time</th>
                                <th className="p-2 font-medium px-10">Total Booking</th>
                                <th className="p-2 font-medium px-10">Earning</th>
                            </tr>
                        </thead>

                        <tbody className="text-sm font-light ">
                         {data.data.slice(0,4).map((show,index)=>(
                             <tr key={index} className=" border-b border-primary/10 bg-primray/5
                              even:bg-primary/10"> 
                                 <td className="p-2 min-w-45 pl-5">{show.original_title}</td>
                                 <td className="p-2 pl-5">{dateFormat(show.created_at)}</td>
                                 <td className="p-2 pl-5">{show.occupiedSeats}</td>
                                 <td className="p-2 pl-5">{currency}{show.occupiedSeats * show.showPrice}</td>
                             </tr>
                         ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </>
    ) : <LoadingAnimation />
}

export default ListShow