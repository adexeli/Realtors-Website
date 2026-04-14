import "./TestimonialCard.css";

function TesttimonialCard({ image, name, title, testimonial }) {
  return (
    <div className="test-card">
      <div className="test-top">
        <img src={image} alt={name} className="test-image" />
        <div className="name-title-container">
          <h3 className="test-name">{name}</h3>
          <p className="test-title">{title}</p>
        </div>
      </div>
      <p className="test-testimonial">{testimonial}</p>
    </div>
  );
}

export default TesttimonialCard;
