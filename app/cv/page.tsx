"use client";

import { useEffect } from "react";

export default function CVPage() {
  useEffect(() => {
    const downloadBtn = document.getElementById("download-btn");
    const cvContent = document.getElementById("cv-content");

    if (downloadBtn && cvContent) {
      downloadBtn.addEventListener("click", () => {
        const opt = {
          margin: 0.5,
          filename: "Diomar_B_Molina_CV.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        };
        if (typeof window !== "undefined" && (window as any).html2pdf) {
          (window as any).html2pdf().set(opt).from(cvContent).save();
        }
      });
    }
  }, []);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }

        body {
          background-color: #0f0f0f;
          color: #fff;
          line-height: 1.6;
          padding: 40px 20px;
        }

        a {
          color: #a855f7;
          text-decoration: none;
        }

        a:hover {
          text-decoration: underline;
        }

        h1,
        h2,
        h3 {
          color: #fff;
          margin-bottom: 5px;
          margin-top: 0;
        }

        h1 {
          font-size: 2.2rem;
        }

        h2 {
          font-size: 1.5rem;
          color: #a855f7;
          margin-top: 10px;
          margin-bottom: 8px;
          border-bottom: 1px solid #a855f7;
          padding-bottom: 5px;
        }

        h3 {
          font-size: 1.2rem;
          margin-bottom: 2px;
          margin-top: 5px;
        }

        p,
        li {
          font-size: 1rem;
          color: #ccc;
          margin-bottom: 3px;
        }

        section {
          margin-bottom: 10px;
        }

        .container {
          max-width: 900px;
          margin: 0 auto;
          background: #1a1528;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 0 25px rgba(168, 85, 247, 0.4);
        }

        ul {
          list-style-type: disc;
          margin-left: 20px;
          margin-bottom: 10px;
        }

        .btn-download {
          display: inline-block;
          margin-top: 20px;
          padding: 12px 25px;
          border-radius: 12px;
          font-weight: 600;
          text-decoration: none;
          color: #fff;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          cursor: pointer;
          box-shadow: inset 0 0 6px rgba(255, 255, 255, 0.1),
            0 4px 18px rgba(168, 85, 247, 0.25);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .btn-download:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 28px rgba(168, 85, 247, 0.5),
            0 0 18px rgba(182, 105, 255, 0.35);
        }

        .section-content {
          margin-top: 10px;
        }

        @media (max-width: 600px) {
          body {
            padding: 20px 10px;
          }

          .container {
            padding: 20px;
          }
        }
      `}</style>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
      <div className="container" id="cv-content">
        <h1>Diomar Balasta Molina</h1>
        <p>Age: 21</p>
        <p>
          Email:{" "}
          <a href="mailto:dbmolina806.pbox@parsu.edu.ph">
            dbmolina806.pbox@parsu.edu.ph
          </a>
        </p>
        <p>Phone: 09858851059</p>
        <p>Location: Balaynan, Goa, Camarines Sur</p>

        <section>
          <h2>Education</h2>
          <div className="section-content">
            <h3>Partido State University</h3>
            <p>BS in Computer Science (BSCS) — 3rd Year</p>
          </div>
        </section>

        <section>
          <h2>Skills</h2>
          <div className="section-content">
            <h3>Technical:</h3>
            <p>HTML, CSS, JavaScript, PHP, MySQL</p>
            <h3>Other / Hobbies:</h3>
            <p>Freelance Photographer</p>
            <h3>Soft Skills:</h3>
            <p>
              Problem-solving, Teamwork & Collaboration, Time Management,
              Adaptability, Communication
            </p>
          </div>
        </section>

        <section>
          <h2>Projects / Portfolio</h2>
          <div className="section-content">
            <h3>RRFrancisco Beverage Inventory System</h3>
            <p>
              Web-based system to manage beverage inventory, track supplier and
              customer transactions, and streamline order processing.
            </p>

            <h3>ParSU PAY</h3>
            <p>
              Secure e-wallet web application for Partido State University,
              enabling students, faculty, and staff to make digital
              transactions, fund loading, and transaction tracking.
            </p>

            <h3>Pitik ni DM Booking Web</h3>
            <p>
              Photography booking platform that helps clients browse photo
              packages and reserve sessions through a clean and intuitive
              interface.
            </p>
          </div>
        </section>

        <button className="btn-download" id="download-btn">
          Download CV as PDF
        </button>
      </div>
    </>
  );
}
