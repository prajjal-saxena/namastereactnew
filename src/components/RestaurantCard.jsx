const RestaurantCard = (props) => {
//    const {resName, cuisins} = props;
   const {resData} = props;
   const {name, cuisines, avgRating, costForTwo, cloudinaryImageId, sla} = resData?.data;
   return (
     <div className="res-card">
        <img className="res-logo" alt="res-logo" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/" + cloudinaryImageId} />
        <h3>{name}</h3>
        <h4>{cuisines.join(", ")}</h4>
        <h4>{avgRating} stars</h4>
        <h4>{costForTwo}</h4>
        <h4>{sla?.deliveryTime} minutes</h4>
     </div>
   )
}

export default RestaurantCard;