import { FaArrowUp } from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-content">

        <p className="copyright">
          © 2026 <strong>Sivapriya T</strong>. All Rights Reserved.
        </p>

        <p className="location">
          Erode, Tamil Nadu
        </p>

      </div>

      <button
        className="scroll-top"
        onClick={scrollToTop}
      >
        <FaArrowUp />
      </button>

    </footer>
  );
}

export default Footer;