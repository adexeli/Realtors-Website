import React from "react";
import "./FeaturedListing.css";
import { GoArrowUpRight } from "react-icons/go";
import PropertyCard from "./PropertyCard";

import house1 from "./assets/Featcard1.jpg";
import house2 from "./assets/Featcard2.jpg";
import house3 from "./assets/Featcard3.jpg";

function FeaturedListing() {
  return (
    <div className="container_main">
      <div className="featured-listing">
        <div className="title-container">
          <div className="left-title">
            <h2>Discover Our Featured Listings</h2>
            <p>Check out our handpicked selection of featured properties.</p>
          </div>
          <div className="right-title">
            <h3>See All Properties</h3>
            <GoArrowUpRight size={20} color="#000" />
          </div>
        </div>
        <div className="card-grid">
          <PropertyCard
            image={house1}
            isFeatured={true}
            title="House on the Hollywood"
            price="$4,600"
            beds={6}
            baths={2}
            sqft={200}
          />
          <PropertyCard
            image={house2}
            isFeatured={true}
            title="Comfortable Villa Green"
            price="$5,800"
            beds={9}
            baths={3}
            sqft={600}
          />
          <PropertyCard
            image={house3}
            isFeatured={true}
            title="Quality House For Sale"
            price="$2,500"
            beds={10}
            baths={2}
            sqft={500}
          />
        </div>
      </div>
    </div>
  );
}

export default FeaturedListing;
