import {Outlet} from 'react-router'
import ThemeSwap from '../components/ThemeSwap'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'

const PublicLayout = () => {
  return (
    <div className='min-h-screen flex flex-col'>
        <NavBar/>
        <main className='flex flex-1'>
          <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default PublicLayout