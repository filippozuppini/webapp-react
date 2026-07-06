import { Outlet } from 'react-router-dom'
import Navbar from '../components/navbar'
import Footer from '../components/Footer'

export default function DefaultLayout () {

    return (
        <>
            
            <Navbar />
            
            <main className="container vh-100">
                <Outlet />
            </main>

            <Footer />
        
        </>
    )

}