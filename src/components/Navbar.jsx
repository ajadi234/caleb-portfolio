
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
<nav id="top"></nav>

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="navbar">
      <a
        href="#home"
        className="nav-logo"
        onClick={() => setMenuOpen(false)}
      >
        CALEB<span>DEV</span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map(([name, link]) => (
          <a
            href={link}
            key={name}
            onClick={() => setMenuOpen(false)}
          >
            {name}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="nav-cta"
        onClick={() => setMenuOpen(false)}
      >
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
};

export default Navbar;
