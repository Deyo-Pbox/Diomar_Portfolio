"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [typing, setTyping] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  const roles = [
    "3rd Year Computer Science Student",
    "Freelance Photographer",
    "Aspiring Web Developer",
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timer = setTimeout(
      () => {
        if (!isDeleting && typing.length < currentRole.length) {
          setTyping(currentRole.substring(0, typing.length + 1));
        } else if (isDeleting && typing.length > 0) {
          setTyping(typing.substring(0, typing.length - 1));
        } else if (typing.length === currentRole.length && !isDeleting) {
          setTimeout(() => setIsDeleting(true), 1500);
        } else if (isDeleting && typing.length === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timer);
  }, [typing, isDeleting, roleIndex]);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const overlay = document.getElementById("contact-overlay");
    if (overlay) {
      overlay.classList.add("show");
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h2>
          Hi, I'm <span className="purple">Diomar Molina</span>
        </h2>
        <h3>
          And I'm a<span style={{ color: "#a855f7" }}> {typing}</span>
          <span className="cursor">|</span>
        </h3>
        <p>
          I'm a third-year Computer Science student passionate about web
          development and digital creativity. I enjoy learning new tools,
          building projects, and turning ideas into simple, functional designs.
        </p>
        <p>
          My tech stack includes HTML, CSS, JavaScript, PHP, and MySQL, with a
          growing interest in UI/UX design. I also enjoy photography, where I
          capture moments that inspire creativity and storytelling.
        </p>
        <div className="hero-buttons">
          <a href="/cv" className="btn glass-btn download">
            Download CV
          </a>
          <a
            href="#contact"
            onClick={handleContactClick}
            className="btn glass-btn contact"
          >
            Hire Me
          </a>
        </div>
      </div>
      <div className="hero-image">
        <Image
          src="/logo1.jpg"
          alt="Diomar Molina"
          width={320}
          height={320}
          priority
        />
      </div>
    </section>
  );
}
