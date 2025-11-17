import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './Menobarr.css'
import { Helmet } from "react-helmet";
import 'bootstrap/dist/css/bootstrap.min.css';

function Menobar() {
  const [count, setCount] = useState(0)

  return (
  <div>
    <div className="Menobarrr">
     <div className="nav-left">
       <h1 className='textlogo'>HackerRank</h1>

     <img className='imglogo' src="./imgessss/۱۲۲۱.jpeg" alt="" />

    <p className='mmmmm'>.</p>

    <nav className="navv d-none d-lg-flex">
      <a href="#">Products</a>
      <a href="#">Solutions</a>
      <a href="#">Resources</a>
      <a href="#">Pricing</a>
    </nav>
   </div>
     <p className='mmm'>.</p>
    <img className="imglll d-none d-lg-flex" src="./imgessss/kkkk.jpeg" alt="" />
    <div className="menu-icon d-block d-lg-none">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className="menu-svg"
  >
    <path
      fill="white"
      d="M7 5h14v2H7V5zm0 6h14v2H7v-2zm0 6h14v2H7v-2zM4 5.5q-.625 0-1.062.438Q2.5 6.375 2.5 7t.438 1.062Q3.375 8.5 4 8.5t1.062-.438Q5.5 7.625 5.5 7t-.438-1.062Q4.625 5.5 4 5.5zM4 11.5q-.625 0-1.062.438Q2.5 12.375 2.5 13t.438 1.062Q3.375 14.5 4 14.5t1.062-.438Q5.5 13.625 5.5 13t-.438-1.062Q4.625 11.5 4 11.5zM4 17.5q-.625 0-1.062.438Q2.5 18.375 2.5 19t.438 1.062Q3.375 20.5 4 20.5t1.062-.438Q5.5 19.625 5.5 19t-.438-1.062Q4.625 17.5 4 17.5z"
    />
  </svg>
</div>


   <button className='butttom  d-none d-lg-flex'>Request Demo</button>
  <button className='butttom2222 d-none d-lg-flex'>Sing U'p</button>

   </div>
   
   </div>



  
  )
}

export default Menobar
