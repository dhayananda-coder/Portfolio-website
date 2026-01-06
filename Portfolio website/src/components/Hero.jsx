import heroVideo from "../assets/hero-video.mp4";

const Home = () => {
  return (
    <section className="hero">
      {/* VIDEO BACKGROUND */}
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="hero-overlay"></div>

      {/* CONTENT */}
      <div className="hero-content">
        <h1>Welcome to My Portfolio Website</h1>
        <h3>Frontend / React Developer</h3>
        <p>
          I build clean, responsive and user-friendly web applications.
        </p>
      </div>
    </section>
  );
};

export default Home;
