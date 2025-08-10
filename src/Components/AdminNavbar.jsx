import pvr from '../assets/pvr.png'
import { Link } from 'react-router-dom'

const AdminNavbar = ()=>{
    return(
        <div className=" flex  mt-4 px-6  pb-4 md:px-14  border-b border-gray-300/30">
        <Link to="/">
           <img src={pvr} alt="logo" className='w-10 h-auto'/>
        </Link>
        </div>
    )
}

export default AdminNavbar