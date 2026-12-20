const Shimmer = () => {
   return (
     <div className="body">
        <div className="shimmer shimmer-btn"></div>
        <div className="res-container">
           {Array(8).fill("").map((_, index) => (
              <div className="shimmer-card" key={index}>
                 <div className="shimmer shimmer-img"></div>
                 <div className="shimmer shimmer-title"></div>
                 <div className="shimmer shimmer-line"></div>
                 <div className="shimmer shimmer-line short"></div>
              </div>
           ))}
        </div>
     </div>
   )
}

export default Shimmer;
