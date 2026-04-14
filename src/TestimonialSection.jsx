import TesttimonialCard from "./TestimonialCard";
import "./TestimonialSection.css";

import testimage1 from "./assets/testimage.jpg";

function TestimonialSection() {
  return (
    <div className="container_main">
      <div className="testimonial-section">
        <div className="test-main-title">
          <h2>Testimonials</h2>
        </div>
        <div className="test-cards">
          <TesttimonialCard
            image={testimage1}
            name={"John Doe"}
            title={"Property Owner"}
            testimonial={
              "I am extremely satisfied with the service provided. The team was professional and helped me find the perfect property."
            }
          />
          <TesttimonialCard
            image={testimage1}
            name={"John Doe"}
            title={"Property Owner"}
            testimonial={
              "I am extremely satisfied with the service provided. The team was professional and helped me find the perfect property."
            }
          />
          <TesttimonialCard
            image={testimage1}
            name={"John Doe"}
            title={"Property Owner"}
            testimonial={
              "I am extremely satisfied with the service provided. The team was professional and helped me find the perfect property."
            }
          />
        </div>
      </div>
    </div>
  );
}

export default TestimonialSection;
