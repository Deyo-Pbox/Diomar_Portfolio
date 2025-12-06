"use client";

export default function Navbar() {
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const overlay = document.getElementById("contact-overlay");
    if (overlay) {
      overlay.classList.add("show");
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h1>
          <span className="highlight">DIOMAR</span> MOLINA
          <br />
          PORTFOLIO
        </h1>
      </div>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#contact" onClick={handleContactClick}>
          Contact
        </a>
      </div>
    </nav>
  );
}
