import "./AptLargeCards.css";

function AptLargeCards({ image, title, description }) {
  return (
    <div className="card-container">
      <img src={image} alt={title} className="card-image" />
      <div className="card-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default AptLargeCards;
