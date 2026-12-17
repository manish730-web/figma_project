import {
  FaTrophy,
  FaShieldAlt,
  FaTruck,
  FaHeadset,
} from "react-icons/fa";

import "./Benefits.css";

function Benefits() {
  const benefits = [
    {
      icon: <FaTrophy />,
      title: "High Quality",
      description: "Crafted from top materials",
    },
    {
      icon: <FaShieldAlt />,
      title: "Warranty Protection",
      description: "Over 2 years",
    },
    {
      icon: <FaTruck />,
      title: "Free Shipping",
      description: "For orders over $150",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Dedicated support",
    },
  ];

  return (
    <section className="benefits-section">
      <div className="container">
        <div className="row">
          {benefits.map((item, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="benefit-item">
                <div className="benefit-icon">
                  {item.icon}
                </div>

                <div className="benefit-content">
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;