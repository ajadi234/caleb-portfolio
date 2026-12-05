
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <span>© {new Date().getFullYear()} Caleb Ajadi</span>

        <span>Built with React, Three.js and Framer Motion.</span>

        <a href="#top" className="back-to-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
