import { LayoutDashboardIcon, ListCollapseIcon, ListIcon, PlusSquareIcon } from "lucide-react"
import { NavLink } from "react-router"


const AdminSideBar = ()=>{

   const user ={
    firstName :'Admin',
    lastName : 'user'
   }
   
   const adminNavlinks = [
    {name:'Dashboard' ,path:'/admin' ,icon : LayoutDashboardIcon},
    {name:'Add Show' ,path:'/admin/add-show' ,icon : PlusSquareIcon},
    {name:'List Show' ,path:'/admin/list-show' ,icon : ListIcon},
    {name:'List Booking' ,path:'/admin/list-booking' ,icon : ListCollapseIcon},
   ]

    return(
        <div>
              <div className="h-[calc(1000vh-64px)] md:flex flex-col items-center pt-8 
              max-w-13 md:max-w-60 w-full border-r border-gray-300/20 text-sm">
               <img src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740" alt="sidebar"  className="h-9 md:h-14 w-9 md:w-14  rounded-full mx-18 "/>
               <p className=" mt-2 text-base max-md:hidden">{user.firstName} {user.lastName}</p>

               <div className="w-full ">
                {adminNavlinks.map((link,index)=>(
                  <NavLink key={index}  to={link.path} end className={({isActive})=>`relative flex items-center max-md:justify-center gap-2 w-full 
                  py-2.5  min:md:pl-10 first:mt-6  text-gray-400 px-5 ${isActive && 'bg-primary/15 text-primary group'}`}>

                  {({isActive})=>(
                    <>
                    <link.icon className="w-5 h-5 "/>
                    <p className="max-md:hidden">{link.name}</p>
                    <span className={`w-1.5 h-10 rounded-l right-0 absolute ${isActive && 'bg-primary'} `} />
                    </>
                  )}
                  </NavLink>
                ))}
               </div>
              </div>
             
        </div>
    )
}

export default AdminSideBar