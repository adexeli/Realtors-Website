import {
  MdOutlineBed,
  MdOutlineBathtub,
  MdOutlineSquareFoot,
  MdOutlineFlashOn,
} from "react-icons/md";
import "./PropertyCard.css";

function PropertyCard({ image, isFeatured, title, price, beds, baths, sqft }) {
  return (
    <div className="property-card">

      <div className="card-image-container">
        <img src={image} alt={title} className="propcard-image" />


        {isFeatured && (
          <div className="featured-badge">
            <MdOutlineFlashOn /> FEATURED
          </div>
        )}
      </div>


      <div className="card-cont">
        <h3 className="card-title">{title}</h3>

        <div className="card-footer">
          <span className="card-price">{price}</span>

          <div className="card-amenities">
            <span className="amenity">
              <MdOutlineBed size={18} /> {beds}
            </span>
            <span className="amenity">
              <MdOutlineBathtub size={18} /> {baths}
            </span>
            <span className="amenity">
              <MdOutlineSquareFoot size={18} /> {sqft}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
