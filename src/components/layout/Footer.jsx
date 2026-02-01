import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
function Footer() {
    return (

        <div className="relative w-full h-full bg-background">
  
      {/* Footer content above animation */}
      <footer className="relative z-10 text-gray-700 container mx-auto px-8 md:px-12 py-6 md:py-10 md:pt-20">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row gap-25">
          {/* Brand */}
          <div className="lg:w-2/5">
            <h2 className="text-2xl font-bold text-gray-900">SHREE SHOE STORE</h2>
           <p className="mt-4 text-sm text-gray-700 leading-relaxed text-justify">
            Step into style with Shree Shoe Stores – premium shoes crafted for unmatched comfort, durability, and fashion-forward design. 
            Every pair is carefully handmade using high-quality materials, combining modern trends with timeless craftsmanship. 
            Join thousands of satisfied customers and experience the perfect blend of style and comfort today!
          </p>

          </div>

          {/* Follow Us */}
          <div className="lg:w-1/5">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Follow Us</h3>
            <p className="text-sm text-gray-700 text-justify">
              Join the Shree Shoe Stores community and never miss out on our latest collections, exclusive offers, and style tips. 
            </p>
            <div className="mt-4 flex gap-4">
              <a
                href="#"
                className="text-blue-600 hover:text-blue-800 transition-colors text-xl"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="text-sky-500 hover:text-sky-700 transition-colors text-xl"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="text-pink-500 hover:text-pink-700 transition-colors text-xl"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

            </div>

          
          </div>

          {/* Contact */}
          <div className="lg:w-2/5">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Contact Us</h3>
            <p className="text-sm text-gray-700">
              Shree Shoe Stores HQ . Chabahil, Kathmandu, <br />
              <span className="font-medium">Phone:</span> +977 9816413787 <br />
              <span className="font-medium">Email:</span> support@Shree Shoe Storeshoe.com
            </p>
          </div>
        </div>

      
      {/* Links Section */}
      <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-700">
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Home</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Shop</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">New Arrivals</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Best Sellers</li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Customer Care</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-700">
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Contact Us</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">FAQs</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Shipping & Delivery</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Returns & Exchanges</li>
          </ul>
        </div>

        {/* My Account */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">My Account</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-700">
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Login / Register</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Order History</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Wishlist</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Track Order</li>
          </ul>
        </div>

        {/* Promotions */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Promotions</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-700">
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Gift Cards</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Special Offers</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Newsletter Signup</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Affiliate Program</li>
          </ul>
        </div>
      </div>


        {/* Bottom */}
        <div className="mt-16 border-t pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Shoe Store. All rights reserved.
        </div>
      </footer>
    </div>
        // <div className ="bg-blue-500 pt-1 mt-5  sm: grid  md:grid grid-cols-2 lg:grid-cols-3">
            
        //     <div className = " sm:grid-cols-1 md: grid-cols-2 mb-2 ">
        //     <p className="text-black text-2xl ml-2.5 font-serif"> Shoe-Store</p>
        //     <p className="text-blue-200 ml-2.5 "> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio perspiciatis vel totam saepe hic repudiandae fugit aperiam distinctio optio. Sapiente culpa ipsa, aliquam voluptatem fugit animi iure voluptates ducimus blanditiis.</p>
        //     </div>

        //     <div className = "sm:grid-cols-1 md: grid-cols-2 mb-2 font-serif">
            
        //     <p className="text-black ml-2.5 "> Follow us</p>
        //     <p className="text-white ml-2.5"> Check our fancy store and follow us on Instagram </p>

        //     </div>
            
        //      <div className = "sm:grid-cols-1 md: grid-cols-2 mb-2 font-semibold font-serif">
        //     <p className="text-white ml-2.5 "> Contact Us</p>
        //     <ul className="text-amber-200 ml-2.5">
        //         <li> E-comm: 4576</li>
        //         <li>Chabahil</li>
        //         <li> Kathmandu</li>
        //     </ul>
        //     </div>
           
        //      <div className = "sm:grid-cols-1 md: grid-cols-2 mb-2 font-serif">
            
        //     <div className = " sm:grid-cols-1 md: grid-cols-2 mb-2">
        //     <p className="text-white ml-2.5 grid grid-cols-1 font-serif"> Information</p>
        //     <ul className="text-amber-200 ml-2.5">
        //         <li> About Us</li>
        //         <li> Information</li>
        //         <li> Privacy Policy</li>
        //         <li> Terms and Conditions</li>
        //     </ul>

        //     </div>
             
        //     <p className="text-white ml-2.5 "> Service</p>
        //     <ul className="text-amber-200 ml-2.5">
        //         <li> About Us</li>
        //         <li> Information</li>
        //         <li> Privacy Policy</li>
        //         <li> Terms and Conditions</li>
        //     </ul>
        //     </div>
           
            
        //     <div className = " sm:grid-cols-1 md: grid-cols-2  mb-2">
        //     <p className="text-white ml-2.5 grid grid-cols-2 font-serif" > My Account</p>
        //     <ul className="text-amber-200 ml-2.5">
        //         <li> About Us</li>
        //         <li> Information</li>
        //         <li> Privacy Policy</li>
        //         <li> Terms and Conditions</li>
        //     </ul>
        //     </div>


        //    <div className = " sm:grid-cols-1 md: grid-cols-2 mb-2 ">
        //     <p className="text-white ml-2.5 grid grid-cols-2 font-serif"> Our Others</p>
        //     <ul className="text-amber-200 ml-2.5">
        //          <li> About Us</li>
        //         <li> Information</li>
        //         <li> Privacy Policy</li>
        //         <li> Terms and Conditions</li>
        //     </ul>
        //     </div>


        // </div>
    )

}

export default Footer
