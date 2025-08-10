import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { data } from "../assets/data.json"
import dummyDateTime from "../assets/dummyDateTime.json"
import LoadingAnimation from "../Components/LoadingAmination"
import { ArrowRightIcon, ClockIcon, Key } from "lucide-react"
import BlurCircle from "../Components/BlurCircle"

import toast from "react-hot-toast"
const SeatLayout = () => {

    const { id, seat } = useParams()
    const [SelectedSeat, setSelectedSeat] = useState([])
    const [SelectedTime, setSelectedTime] = useState(null)
    const [show, setShow] = useState(null)
    const groupRows =[["A" , "B"] , ["C","D"],["E","F"],["G","H"] ,["I","J"]]


    const navigate = useNavigate()

    const getShow = async () => {
        const show = data.find(show => show.movie_id === parseInt(id))
        if (show) {
            setShow({
                movie: show,
                dateTime: dummyDateTime
            })
        }
    }


    useEffect(() => {
        getShow()
    }, [])



      const handlerSeatClick = (seatId)=>{
         if(!SelectedTime){
            return toast("Please select time first")
         }
         if(!SelectedSeat.includes(seatId) && SelectedSeat.length > 4){
            return toast("You can only select 5 seats")
         }
         setSelectedSeat(prev => prev.includes(seatId) ? prev.filter(seat => seat !== seatId) :[...prev ,seatId])
      }


    const renderSeat = (row ,count = 8)=>(
        <div key={row} className="flex gap-2 mt-2">
           <div className="flex flex-wrap items-center justify-center gap-2">
              {Array.from({length: count }, (_, i) =>{
                const seatId = `${row}${i + 1}`;
                return(
                    <button key={seatId} onClick={()=>handlerSeatClick(seatId)} className={`h-8 w-8 rounded border 
                    border-primary/60 cursor-pointer ${SelectedSeat.includes(seatId) && "bg-primary text-white"}`}>
                        {seatId}
                    </button> 
                )
              })}
           </div>
        </div>
    )


    
    return show ? (
        <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-40 py-30 md:pt:50">
            {/* Available timing*/}
            <div className="w-50 bg-primary/10 border border-primary/20 rounded-lg py-10 h-60  md:top-30">
                <p className=" text-lg font-semibold px-6">Available Timing </p>
                <div className="mt-5 space-y-1">
                    {show.dateTime.map((item) => (
                        <div key={item.time} onClick={() => setSelectedTime(item)} className={`flex items-center gap-2 px-6 py-2 w-max rounded-r-md 
                cursor-pointer transition  ${SelectedTime?.time === item.time ? "bg-primary text-white " : "hover:bg-primary/20"}`}>
                            <ClockIcon className=" w-4 h-4" />

                            <p className="text-sm">{item.time}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* seat timing*/}
            <div className=" relative flex-1 flex-col items-center max-md:mt-16">
                <BlurCircle top="-100px" left="-100px" />
                <BlurCircle bottom="0" right="0" />
                <h1 className="text-2xl font-semibold mb-4 ml-70">Select your seat</h1>



                {/* Screen */}
                <div className="w-full max-w-md text-center text-sm text-gray-500 border-b pb-2 ml-35">
                    --- SCREEN ---
                </div>
                
                {/* seat div */}
                <div className=" flex flex-col items-center mt-10 text-xs text-gray-300">
                     <div>
                        {groupRows[0] .map(row => renderSeat(row))}
                     </div>

                     <div className="grid grid-cols-2 gap-11 ml-10 mt-7 ">
                     {groupRows.slice(1).map((group,idx)=>(
                        <div key={idx}>
                            {group.map(row => renderSeat(row))}
                        </div>
                     ))}
                </div>
                </div>
             

                     <button  onClick={()=> navigate('/myBooking')} className="flex items-center gap-1 mt-20 px-10 py-3 text-sm
                 bg-primary hover:bg-primary-dull transition rounded-full font-medium
                  cursor-pointer active:scale-95 ml-70 ">
                    Proceed to Checkout 
                    <ArrowRightIcon strokeWidth={3}  className="w-3 h-4"/>
                 </button>
            
              
            </div>
        </div>
         


    ) : (
        <LoadingAnimation />
    )
}

export default SeatLayout

