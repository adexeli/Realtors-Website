import React, { useState } from "react";
import { MdSearch, MdTune } from "react-icons/md";
import "./HeroSection.css";
import CustomDropdown from "./CustomDropdown";

function HeroSection() {
  const [activeTab, setActiveTab] = useState("all");
  const typeOptions = [
    { value: "house", label: "House" },
    { value: "apartment", label: "Apartment" },
    { value: "villa", label: "Villa" },
  ];

  const locationOptions = [
    { value: "ny", label: "New York" },
    { value: "la", label: "Los Angeles" },
    { value: "tx", label: "Texas" },
  ];

  return (
    <section className="hero-container">

      <div className="search-widget-wrapper">
        <div className="search-widget">

          <div className="widget-tabs">
            <button
              className={activeTab === "all" ? "tab active" : "tab"}
              onClick={() => setActiveTab("all")}
            >
              All
            </button>
            <button
              className={activeTab === "sale" ? "tab active" : "tab"}
              onClick={() => setActiveTab("sale")}
            >
              For Sale
            </button>
            <button
              className={activeTab === "rent" ? "tab active" : "tab"}
              onClick={() => setActiveTab("rent")}
            >
              For Rent
            </button>
          </div>


          <div className="widget-form">

            <div className="input-group">
              <label>Search</label>
              <input type="text" placeholder="Enter Keywords" />
            </div>


            <div className="input-group">
              <label>Looking For</label>
              <CustomDropdown
                options={typeOptions}
                placeholder="Type"
                onSelect={(val) => console.log("Selected Type:", val)}
              />
            </div>

            <div className="input-group">
              <label>Location</label>
              <CustomDropdown
                options={locationOptions}
                placeholder="Location"
                onSelect={(val) => console.log("Selected Location:", val)}
              />
            </div>


            <div className="input-group">
              <label>Price</label>
              <div className="price-display">
                <input type="text" placeholder="$0" />
                <span>-</span>
                <input type="text" placeholder="$5,800" />
              </div>
            </div>


            <div className="advanced-group">
              <button className="btn-advanced">
                <MdTune size={20} />
                Advanced
              </button>
            </div>


            <div className="submit-group">
              <button className="btn-submit">
                <MdSearch size={22} />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
