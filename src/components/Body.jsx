import RestaurantCard from "./RestaurantCard";// Array dummy data
import resList from "../utils/mockData";

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">
               {/* <RestaurantCard resName="Meghana Foods" cuisins="Biryani, North Indian, Asian"/>
               <RestaurantCard resName="KFC" cuisins= "Burger, Fast Food"/> */}
               {resList.map((restaurant) => (
                // ye id eliye deta hai kyoki suppose phale se hamare pass 10 item they but id nahi thi or ab kisine 
                // new item add kiya toh 11 add kiya toh dubara se re-render honge sarre item but agar humne id de rakhi
                // hogi 1,2,3.... toh new jo ayega bss wohi render hoga , eliye ye jaroori denna hota hai
                // bahut log index use krleta hai but react ki officially doc mein bhi esa mna kiya gaya hai
                  <RestaurantCard key={restaurant.data.id} resData={restaurant} />
               ))}
            </div>
        </div>
    )
}
export default Body;