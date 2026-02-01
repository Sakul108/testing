import React from 'react'
import img from "../assets/images/about/shoez.png"
// import {useState} from 'react'
function About() {
  // const [customer, customerCount] = useState(10000);
  // const[award, awardCount] = useState(100);
 
  return (
  <>


   
  <section className="mt-4 mb-2 flex flex-col items-center text-center gap-6 px-6">
            <h2 className="text-2xl  md:text-3xl font-bold">About Us</h2>
            <img 
              src={img} 
              alt="Company" 
              className="w-full md:w-[95%] lg:w-[95%] object-contain rounded-md shadow-md hover:scale-105 transition"
            />
               

    <p> Our shoes are very fancy and they are the best on Earth. We are all about sustainability, reliablity and changing
      the environment. Our shoes are made from banana leaves, and are all about empowering sustainability.
    </p>

    </section>
 
    {/* <div>
      <p> We have been visited by multiple customers and that count is increasing</p>
      <h2> Customer count:{customer}</h2>
      <button onClick = { ()=> 
      {customerCount(customer+1);
      console.log(customer);

      } } className ='buynow'> Trusted by Millions </button>
    </div>

     <div>
      <p> We have been awarded for our work </p>
      <h2> Count of people:{award}</h2>
       <button onClick = { ()=> {
        awardCount(award+1);
        console.log("award");
      }} className= 'buynow'> Trusted by Critics </button>
     </div> */}


      

    </>
  )
}

export default About
