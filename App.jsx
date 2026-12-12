import React from "react";
import ReactDOM from 'react-dom/client';

/**
 * Header
 * -logo
 * -Nav Items
 * Body
 * search
 * RestaurantContainer
 * -RestaurantCard
 *   -Img
 *   -Name of Res, Star Rating, Cuisine, delivery time
 * Footer
 * -Copyright
 * -Links
 * -Address
 * -Contact
 */ 
const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img src="https://img.magnific.com/premium-vector/logo-steak-restaurant-with-fork-knife_1240970-33805.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Contact us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

const RestaurantCard = () => {
   return (
     <div className="res-card">
        <img className="res-logo" alt="res-logo" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2026/2/21/783dca91-47a2-4bd3-a2ce-ddc33ac3988d_c2caded3-25db-4c2d-befa-b087ffbab4ce.jpg" />
        <h3>Meghana Foods</h3>
        <h4>Biryani, North Indian, Asian</h4>
        <h4>4.4 stars</h4>
        <h4>38 minutes</h4>
     </div>
   )
}

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">
               <RestaurantCard />
               <RestaurantCard />
               <RestaurantCard />
               <RestaurantCard />
               <RestaurantCard />
               <RestaurantCard />
               <RestaurantCard />
               <RestaurantCard />

            </div>
        </div>
    )
}
const AppLayout = () => {
    return (
        <div className="app">
           <Header/>
           <Body/>
        </div>
    )
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout/>);