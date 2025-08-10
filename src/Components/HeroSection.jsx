import { ArrowRight, CalendarIcon,ClockIcon } from "lucide-react"
import Logo from "../assets/marvel-logo.png"
import { useNavigate } from "react-router"

const HeroSection =()=>{
    const navigate = useNavigate()
    return(
        <div className="  flex  flex-col  items-start  justify-center gap-4  px-6  md:px-16 lg:px-36
         bg-[url('https://i.cbc.ca/1.6832858.1683237990!/fileImage/httpImage/image.jpg_gen/derivatives/16x9_1180/guardians-of-the-galaxy-vol-3.jpg?im=Resize%3D780')]
            bg-contain sm:bg-cover bg-no-repeat  h-screen  ">

        <img src={Logo}
         alt="" className="max-h-1/12 lg:h-1/5 mt-20 ml-2" />

         <h1 className="text-5xl md:text-[70px] md:leading-18 font-semibold max-w-110">Guardians<br/> of the Galaxy</h1>
        
        <div className="flex items-center gap-4 text-gray-300">
           <span>Action | Adventure | Sci-Fi</span>
           <div className="flex items-center gap-1">
            <CalendarIcon className="w-4.5 h-4.5"/>2018
           </div>
           <div className="flex items-center gap-1"> 
            <ClockIcon className="w-4.5 h-4.5"/>2h 8m
           </div>
        </div>
        <p className=" max-w-md text-gray-300 ">In a post-apocalytic world where cities rides on wheels and consume each other to survive ,two people 
            meet in london and try to stop a conspiracy
        </p>
        <button onClick={()=>navigate('/movies')} className="flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull
        transition rounded-full font-medium cursor-pointer">
            Explore Movies
            <ArrowRight className="w-5 h-5"/>
        </button>
        </div>
    )
}

export default HeroSection