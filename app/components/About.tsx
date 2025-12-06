"use client";

import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-image">
          <Image
            src="/logo1.jpg"
            alt="Diomar Molina"
            width={320}
            height={320}
            priority
          />
        </div>
        <div className="about-content">
          <h2>
            About <span className="purple">Me</span>
          </h2>
          <h3>Aspiring Web Developer</h3>
          <p>
            Hi, I'm <strong>Diomar Molina</strong>, a 3rd Year Computer Science
            student who's still learning and exploring the world of technology
            and design. I enjoy creating simple and functional projects that
            help me grow my skills and understand how things work.
          </p>
          <p>
            Aside from coding, I also do freelance photography, which lets me
            express creativity from a different perspective. I aim to combine
            both design and logic in everything I build, from web projects to
            visual storytelling.
          </p>
          <a href="/cv" className="btn glass-btn download">
            See More
          </a>
        </div>
      </div>
    </section>
  );
}
