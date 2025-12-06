export default function Services() {
  const services = [
    {
      icon: "🎨",
      title: "Basic UI/UX Design",
      description:
        "I create simple and user-friendly layouts while learning more about design principles. I focus on building clean interfaces that help users interact smoothly.",
      link: "https://www.interaction-design.org/literature/topics/ui-design",
    },
    {
      icon: "💻",
      title: "Web Development",
      description:
        "I create simple and user-friendly layouts while learning about design. I focus on interfaces that make navigation smooth and help me explore new tools.",
      link: "https://en.wikipedia.org/wiki/Web_development",
    },
    {
      icon: "📸",
      title: "Photography",
      description:
        "I offer photography services where I capture meaningful and creative moments. I focus on providing quality shots that highlight emotions and stories.",
      link: "https://en.wikipedia.org/wiki/Photography",
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">
          My <span>Services</span>
        </h2>
        <div className="services-container">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <i className="icon">{service.icon}</i>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a
                href={service.link}
                target="_blank"
                rel="noopener noreferrer"
                className="read-more-btn"
              >
                Read More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
