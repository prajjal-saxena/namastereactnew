const RestaurantCard = (props) => {
//    const {resName, cuisins} = props;
   const {resData} = props;
   const {name, cuisines, avgRating, costForTwo, deliveryTime} = resData?.data;
   return (
     <div className="res-card">
        <img className="res-logo" alt="res-logo" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2026/2/21/783dca91-47a2-4bd3-a2ce-ddc33ac3988d_c2caded3-25db-4c2d-befa-b087ffbab4ce.jpg" />
        <h3>{name}</h3>
        <h4>{cuisines.join(", ")}</h4>
        <h4>{avgRating} stars</h4>
        <h4>₹{costForTwo / 100} for two</h4>
        <h4>{deliveryTime} minutes</h4>
     </div>
   )
}

export default RestaurantCard;