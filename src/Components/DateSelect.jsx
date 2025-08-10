import { ChevronRightIcon, ChevronsLeftIcon } from "lucide-react";
import BlurCircle from "./BlurCircle";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

// Sample hardcoded date data
const sampleDateTime = {
  "2025-07-26": true,
  "2025-07-27": true,
  "2025-07-28": true,
  "2025-07-29": true,
  "2025-07-30": true,
};

const DateSelect = ({ dateTime = sampleDateTime, id }) => {
    
     const navigate = useNavigate()

    const[selected,setSelected] = useState(null)

     const onBookHandler =()=>{
       if(!selected){
        return toast('Please select a date')
       }
       navigate(`/movies/${id}/${selected}`)
       scrollTo(0,0)
     }
  return (
    <div id="dateSelect" className="pt-30 ml-37 mr-37">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative p-8 bg-primary/10 border border-primary/20 rounded-lg">
        {/* Blur background circles */}
        <BlurCircle top="-100px" left="-100px" />
        <BlurCircle top="100px" right="0px" />

        {/* Left Section */}
        <div>
          <p className="text-lg font-semibold">Choose Date</p>
          <div className="flex items-center gap-8 text-sm mt-5">
            <ChevronsLeftIcon width={28} />

            <div className="grid grid-cols-3 md:flex flex-wrap md:max-w-lg gap-y-10 gap-x-4">
              {Object.keys(dateTime).map((date) => (
                <button onClick={()=>setSelected(date)}
                  key={date}
                  className={`flex flex-col items-center justify-center h-14 w-14 aspect-square rounded
                   cursor-pointer hover:bg-primary/20 transition ${selected === date ? "bg-primary text-white" :"border border-primary/70"}`} 
                  aria-label={`Select ${new Date(date).toDateString()}`}
                >
                  <span>{new Date(date).getDate()}</span> 
                  <span>{new Date(date).toLocaleString("en-US", { month: "short" })}</span>
                </button>
              ))}
            </div>

            <ChevronRightIcon width={28} />
          </div>
        </div>

        {/* Book Now Button */}
        <button  onClick={onBookHandler} className="bg-primary text-white px-8 py-2 mt-6 rounded hover:bg-primary/90 transition-all cursor-pointer">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default DateSelect;
