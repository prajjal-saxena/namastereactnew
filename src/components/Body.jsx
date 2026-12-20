import RestaurantCard from "./RestaurantCard";// Array dummy data
import Shimmer from "./Shimmer";
import { useEffect, useState } from "react";
import resList from "../utils/mockData";

const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState([])
    // const [listOfRestaurants, setListOfRestaurants] = array destructuring
    // hum esa asa bhi likh sakte hai
    // const arr = useState(resList)
    // const  [listOfRestaurants, setListOfRestaurants] =arr;
    // const listOfRestaurants = arr[0]
    // const setListOfRestaurants = arr[1]
    const [filteredRestaurant, setFilterRestaurant] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    console.log(searchValue)

    // useeffect always jab component render ho jatta hai tab call hota hai tab work krta hai
    useEffect(() => {
        // console.log("useEffect called");
        fetchData();
    }, []);

    const fetchData = async() => {
       const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.5748092&lng=77.35658099999999&collection=83633&tags=layout_CCS_NorthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null");
       const json = await data.json();
       console.log("json", json)
       // only the restaurant cards have "info", other cards are banner/filter widgets
       const restaurants = json?.data?.cards
          ?.filter((item) => item?.card?.card?.info)
          .map((item) => ({ data: item.card.card.info }));
       setListOfRestaurants(restaurants || []);
       setFilterRestaurant(restaurants || []);
    }
    // console.log("render called")

    // CONDITIONAL RENDERIN
    // if(listOfRestaurants?.length == 0) {
    //     return <Shimmer />
    // }
    return listOfRestaurants?.length === 0 ? <Shimmer/> :(
        <div className="body">
            <div className="filter">
                <div className="search">
                    <input type="text" onChange={(e) => {
                       setSearchValue(e.target.value);
                    }} className="search-box" />
                    <button onClick={() => {
                        let searchFilter = listOfRestaurants?.filter((elem) => {
                            return elem.data.name.toLowerCase().includes(searchValue?.toLowerCase());
                        })
                        setFilterRestaurant(searchFilter);
                    }}>Search</button>
                </div>
                <button className="filter-btn" onClick={()=> {
                    const filteredList =  listOfRestaurants?.filter(
                        (res) => res?.data?.avgRating > 4
                    );
                    setListOfRestaurants(filteredList)
                  console.log(listOfRestaurants)
                }}>Top Rated Restaurants</button>   
            </div>
            <div className="res-container">
               {filteredRestaurant.map((restaurant) => (
                  <RestaurantCard key={restaurant.data.id} resData={restaurant} />
               ))}
            </div>
        </div>
    )
}
export default Body;