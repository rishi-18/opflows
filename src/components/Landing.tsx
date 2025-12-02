import React from "react";

interface LandingProps {
  onExplore: () => void;
}

export default function Landing({ onExplore }: LandingProps) {
  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Inter', sans-serif;
          background-color: #111315;
          color: #ffffff;
          overflow-x: hidden;
        }

        .container { width: 90%; max-width: 1400px; margin: 0 auto; }

        nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 0;
        }

        .logo { font-size: 28px; font-weight: 800; color: #ffffff; }

        nav ul {
          display: flex;
          list-style: none;
          gap: 32px;
        }

        nav ul li a {
          text-decoration: none;
          color: #a0a0a0;
          font-weight: 600;
          font-size: 16px;
          transition: color 0.3s;
        }

        nav ul li a:hover { color: #00f0b5; }

        .hero {
          display: grid;
          grid-template-columns: 1fr 1.5fr 1fr;
          align-items: center;
          min-height: calc(100vh - 90px);
          position: relative;
          gap: 20px;
        }

        .hero-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
          z-index: 5;
        }

        .hero-left h1 {
          font-size: 64px;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
          letter-spacing: -2px;
        }

        .hero-left .subtitle {
          font-size: 18px;
          color: #a0a0a0;
          max-width: 380px;
          line-height: 1.6;
        }

        .cta-buttons {
          display: flex;
          gap: 12px;
          margin-top: 10px;
        }

        .cta-buttons button {
          padding: 14px 28px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 700;
          font-size: 16px;
          transition: all 0.3s;
        }

        .get-started {
          background-color: #00f0b5;
          color: #111315;
        }

        .get-started:hover { opacity: 0.8; }

        .contact-us {
          background-color: #2a2a2a;
          color: #e0e0e0;
        }

        .contact-us:hover { background-color: #333; }

        .hero-center {
          position: relative;
          text-align: center;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-center video {
          max-width: 100%;
          width: 600px;
          border-radius: 12px;
          border: 1px solid #00f0b5;
          box-shadow: 0 10px 40px rgba(0, 240, 181, 0.1);
          z-index: 2;
        }

        .brand-name {
          font-weight: 900;
          font-size: 180px;
          letter-spacing: 2px;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          z-index: 1;
          color: #ffffff;
          opacity: 0.07;
          white-space: nowrap;
        }

        .brand-name-top { top: 25%; }
        .brand-name-bottom { bottom: 25%; }

        .hero-right {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-end;
          padding: 40px 0;
          text-align: right;
          z-index: 5;
        }

        .stats h2 {
          font-size: 48px;
          color: #00f0b5;
          font-weight: 800;
          margin: 0;
        }

        .stats p {
          font-size: 16px;
          color: #a0a0a0;
          max-width: 250px;
          line-height: 1.6;
          margin-top: 10px;
        }

        .socials {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .socials a {
          text-decoration: none;
          color: #a0a0a0;
          font-weight: 600;
          transition: color 0.3s;
          font-size: 16px;
        }

        .socials a:hover { color: #00f0b5; }

        @media (max-width: 1200px) {
          .hero {
            grid-template-columns: 1fr;
            text-align: center;
            padding-bottom: 150px;
          }
          nav ul { display: none; }
        }
      `}</style>

      <div className="container">

        <nav>
          <div className="logo">OpFlows</div>
          <ul>
            <li><a href="#">Dashboard</a></li>
            <li><a href="#">Orders</a></li>
            <li><a href="#">Analytics</a></li>
            <li><a href="#">Stores</a></li>
            <li><a href="#">Drivers</a></li>
          </ul>
        </nav>

        <main className="hero">

          <div className="hero-left">
            <h1>POWERING QUICK-COMMERCE OPERATIONS</h1>
            <p className="subtitle">
              A unified control center to monitor orders, manage stores, track riders,
              and streamline multi-platform quick-commerce performance in real time.
            </p>

            <div className="cta-buttons">
              <button className="get-started" onClick={onExplore}>
                Explore Dashboard
              </button>

              <button className="contact-us">
                View Integrations
              </button>
            </div>
          </div>

          <div className="hero-center">
            <div className="brand-name brand-name-top">OP</div>

            <video playsInline autoPlay muted loop>
              <source src="/fuckinghell.mp4" type="video/mp4" />
            </video>

            <div className="brand-name brand-name-bottom">FLOWS</div>
          </div>

          <div className="hero-right">
            <div className="stats">
              <h2>↑ REAL-TIME CONTROL</h2>
              <p>Track orders, delivery routes, inventory health, and platform analytics all in one place.</p>
            </div>

            <div className="socials">
              <a href="#">Docs</a>
              <a href="#">LinkedIn</a>
              <a href="#">Support</a>
            </div>
          </div>

        </main>
      </div>
    </>
  );
}
