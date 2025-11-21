import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Webhomepagetexts.css';
import { Helmet } from "react-helmet";

function Webhomepagetexts() {
   useEffect(() => {
    AOS.init({
     duration: 1000, 
    });
   
   
    AOS.refresh();
  }, []);

  const [count, setCount] = useState(0);

  return (
    <div data-aos="fade-left" className='Webhomepagetexts'>
      <div className='divtexts'>
        <h1 className='Webhomepagetexts-nnn'>The future</h1>
        <h1 className='Webhomepagetexts-nnn'>of development</h1>
        <h1 className='Webhomepagetexts-nnn' style={{ color: 'white' }}>
  is 
  <img className='asarangosht' src="/public/imgessss/asarangosht.png" alt="" style={{ display: 'inline-block', verticalAlign: 'middle' }} /> 
  human + 
  <img className='setareh' src="/public/imgessss/5ce79aee-aa95-4cfb-a492-ee91be9edb79.png" alt="" style={{ display: 'inline-block', verticalAlign: 'middle' }} /> 
  AI
</h1>

<br />
<br />

      </div>
     
      <div class="center-container">

    <p>We help you map the skills you need. track the skills you </p>
    <p>have. and close your gaps to thrive in a GenAI world.</p>

</div>

<br />

<button className='buttomcenter'>Join The Commurity</button>
    </div>
  );
}

export default Webhomepagetexts;
