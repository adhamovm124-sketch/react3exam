
import './App.css'

import { ToastContainer } from 'react-toastify'
import Home from './Page/Home/Home'
import About from './Page/About/About'
import Contact from './Page/Contact/Contact'
import Signin from './Page/Signin/Signin'
import Header from './components/Header/Header'
import { Routes, Route} from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Notfound from './Page/Notfound/Notfound'
import Header2 from './components/Header/Header2'
import Accaunt from './Page/Accaunt/Accaunt'
import Wish from './Page/Wishlist/Wish'
import Cartlist from './Page/Cart/Cartlist'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import SinglePage from './Page/SinglePage/SinglePage'

function App() {



  return (
    <>
      <div className="Main">
      <HelmetProvider/>
      <Header2/>
      <Header/>
      <Routes>
        <Route path="/home" element={<Home/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Signin" element={<Signin/>} />
        <Route path="*" element={<Notfound/>} />
        <Route path="/Accaunt" element={<Accaunt />} />
        <Route path='/Wish' element={<Wish/>}/>
        <Route path='/Cartlist' element={<Cartlist/>}/>
        <Route path='/SinglePage/:id' element={<SinglePage/>}/>
      </Routes>
      <ToastContainer />
      <Footer/>
      
    </div>
    </>
  )
}


export default App