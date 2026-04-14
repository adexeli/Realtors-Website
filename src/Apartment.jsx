import AptLargeCards from "./AptLargeCards";
import "./Apartment.css";

import image1 from "./assets/Featcard1.jpg";
import image2 from "./assets/Featcard2.jpg";
import image3 from "./assets/Featcard3.jpg";

function Apartment() {
  return (
    <div className="container_main">
      <div className="apartment-container">
        <div className="apttitle-container">
          <h2>Available Apartments</h2>
          <p>
            Explore our selection of apartments available for rent or purchase.
          </p>
        </div>
        <div className="apartment-cards">
          <div className="cards">
            <div className="cards-top">
              <AptLargeCards
                image={image1}
                title={"Modern Apartment in Downtown"}
                description={"7 properties available"}
              />
            </div>
            <div className="cards-bottom">
              <AptLargeCards
                image={image2}
                title={"Modern Apartment in Downtown"}
                description={"7 properties available"}
              />
              <AptLargeCards
                image={image3}
                title={"Modern Apartment in Downtown"}
                description={"7 properties available"}
              />
            </div>
          </div>
          <div className="cards">
            <div className="cards-top">
              <AptLargeCards
                image={image1}
                title={"Modern Apartment in Downtown"}
                description={"7 properties available"}
              />
            </div>
            <div className="cards-bottom">
              <AptLargeCards
                image={image1}
                title={"Modern Apartment in Downtown"}
                description={"7 properties available"}
              />
              <AptLargeCards
                image={image1}
                title={"Modern Apartment in Downtown"}
                description={"7 properties available"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Apartment;
