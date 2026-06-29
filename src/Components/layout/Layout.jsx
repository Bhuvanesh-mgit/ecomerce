import Navbar from "../navbar/Navbar"
import Footer from "../footer/Footer"


const Layout = ({children}) => {
  return (
    
    <div>
        <Navbar/>

    <div className="Content">
        {children}
    </div>

    <Footer/>
   </div> 
  )
}


export default Layout