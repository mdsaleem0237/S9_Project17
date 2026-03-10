import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ErrorPage.css";

const ErrorPage = () => {

  const navigate = useNavigate();

  useEffect(() => {
    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3,
        dx: (Math.random() - 0.5) * 1,
        dy: (Math.random() - 0.5) * 1
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "rgba(0,255,255,0.8)";

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="error-container">

      <canvas id="particleCanvas"></canvas>

      <div className="error-card">

        <h1 className="glitch" data-text="401">401</h1>

        <h2 className="error-title">ACCESS DENIED</h2>

        <p className="error-msg">
          Invalid username or password
        </p>

        <button
          className="retry-btn"
          onClick={() => navigate("/")}
        >
          TRY AGAIN
        </button>

      </div>

    </div>
  );
};

export default ErrorPage;