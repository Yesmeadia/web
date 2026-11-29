import EcYesMarqueeCarousal from "@/components/ui/EcYesMarqueeCarousal";
import "./ec-yes.scss";

function ButterflyIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Center head */}
      <circle cx="16" cy="6.4" r="1.35" fill="white" fillOpacity="0.9" />
      {/* Center Y-shaped tapered body & raised arms */}
      <path
        d="M16 12.2C14.8 9.2 12.6 6.8 9.9 5.5C12.2 7.4 13.9 10.1 14.9 13.2C15.3 15.8 15.6 19.2 16 23.2C16.4 19.2 16.7 15.8 17.1 13.2C18.1 10.1 19.8 7.4 22.1 5.5C19.4 6.8 17.2 9.2 16 12.2Z"
        fill="white"
        fillOpacity="0.9"
      />
      {/* Left upper wing */}
      <path
        d="M14.2 13.5C12.6 9.4 8.7 5.5 4.3 5.5C2.1 5.5 1.8 7.4 3 9.7C4.2 12 4.6 14.3 6.3 16.3C7.9 18.1 10.7 18.6 13.6 17.3C14.2 16.1 14.4 14.8 14.2 13.5Z"
        fill="white"
      />
      {/* Right upper wing */}
      <path
        d="M17.8 13.5C19.4 9.4 23.3 5.5 27.7 5.5C29.9 5.5 30.2 7.4 29 9.7C27.8 12 27.4 14.3 25.7 16.3C24.1 18.1 21.3 18.6 18.4 17.3C17.8 16.1 17.6 14.8 17.8 13.5Z"
        fill="white"
      />
      {/* Left lower wing */}
      <path
        d="M14.4 15.2C11.9 15.2 9.2 17.2 7.2 19.9C5.5 22.1 6.1 24.4 8.2 25.2C9.7 25.8 11.2 27.3 13 26.8C14.4 26.4 14.7 24.1 14.7 21.2C14.7 18.7 14.7 16.5 14.4 15.2Z"
        fill="white"
        fillOpacity="0.72"
      />
      {/* Right lower wing */}
      <path
        d="M17.6 15.2C20.1 15.2 22.8 17.2 24.8 19.9C26.5 22.1 25.9 24.4 23.8 25.2C22.3 25.8 20.8 27.3 19 26.8C17.6 26.4 17.3 24.1 17.3 21.2C17.3 18.7 17.3 16.5 17.6 15.2Z"
        fill="white"
        fillOpacity="0.72"
      />
    </svg>
  );
}

export default function EcYesPage() {
  return (
    <>
      <section className="ec_yes_banner_container">
        <div className="waves">
          {[1, 2, 3, 4, 5].map((line) => (
            <svg
              key={line}
              className={`wave_line line${line}`}
              viewBox="0 0 1441 538"
              fill="none"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M147.779 87.8706C300.314 51.7182 452.224 7.0047 610.41 30.4613C689.498 42.1888 770.151 70.9571 850.535 97.57C930.944 124.191 1011.09 148.659 1089.26 151.86C1245.6 158.264 1394.15 79.5992 1468.5 40.2236L1542.83 0.855829L1543.5 0.499615L1581.24 410.459L1505.95 415.62L1505.85 414.624L1580.15 409.532L1542.64 2.09474L1468.98 41.1072C1394.67 80.4674 1245.89 159.274 1089.24 152.858C1010.91 149.65 930.64 125.135 850.239 98.516C769.813 71.8891 689.263 43.1598 610.284 31.4485C452.338 8.02749 300.656 52.6692 148.032 88.8426C-4.56184 125.009 -157.938 152.659 -234.619 166.483L-310.861 180.228L-278.027 536.895L-204.919 531.884L-204.827 532.88L-278.933 537.959L-311.941 179.404L-311.501 179.325L-234.819 165.501C-158.137 151.677 -4.78582 124.03 147.779 87.8706Z" />
            </svg>
          ))}
        </div>

        {/* Left Butterfly Icon */}
        <div className="floating_icon icon_left">
          <ButterflyIcon />
        </div>

        <div className="banner_content">
          <h1>
            EC YES <br />
            <span>Pre-life Schools</span>
          </h1>
        </div>

        {/* Top Right Butterfly Icon */}
        <div className="floating_icon icon_top_right">
          <ButterflyIcon />
        </div>

        {/* Bottom Right Butterfly Icon */}
        <div className="floating_icon icon_bottom_right">
          <ButterflyIcon />
        </div>
      </section>

      <section className="wrapper_section">
        <div className="ec_yes_overview">
          <div className="ec_yes_text">
            <h2>Nurturing Young Minds from the Start</h2>
            <p>
              EC YES Pre-life School is an early childhood program dedicated to holistic development, nurturing children congnitive, socially, emotionally, physically, and creatively. In a child-centered, experiential environment, children engage in exploration learning, hands-on activities, and collaborative experiences that foster curiosity, critical thinking, confidence, and resilience. The program provides a strong foundation for lifelong learning, eanabling each child to grow as a well-rounded, adaptable, and creative individual. </p>
          </div>

          <div className="ec_yes_media">
            <img
              src="/ecyes_logo.png"
              alt="EC YES Pre-life Schools"
              loading="lazy"
            />
          </div>
        </div>

        <EcYesMarqueeCarousal />
      </section>
    </>
  );
}
