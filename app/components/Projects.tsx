export default function Projects() {
  const projects = [
    {
      image: "/U-rooms.png",
      name: "U-Rooms",
      description:
        "A web-based tool designed to manage classroom schedules and check room availability in real time. It helps students and staff find vacant rooms, update schedules, and resolve conflicts efficiently.",
    },
    {
      image: "/PitikniDm.png",
      name: "Pitik ni Dm",
      description:
        "A freelance photography service dedicated to capturing genuine and creative moments. Each photo tells a story, preserving memories in a simple and heartfelt way.",
    },
    {
      image: "/PitikniDmBookingWeb.png",
      name: "PitikniDm Booking Web",
      description:
        "A photography booking platform focused on simplicity and convenience. It allows clients to browse packages and reserve sessions with ease.",
    },
    {
      image: "/RRFrancisco.png",
      name: "RRFrancisco Beverage Inventory System",
      description:
        "A web-based system designed to manage beverage inventory, track suppliers and customers, and streamline order processing.",
    },
    {
      image: "/OpenTrack.png",
      name: "OpenTrack",
      description:
        "A web app built to promote transparency by allowing users to view project updates, budgets, and reports in real time. It encourages accountability and trust.",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2>
        My <span>Projects</span>
      </h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img
              src={project.image}
              alt={project.name}
              className="project-image"
            />
            <div className="project-name">{project.name}</div>
            <div className="project-overlay">
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
