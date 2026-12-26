import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo" aria-label="Karthikeya home">MK<span>.</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
      <div className={`nav-links ${open ? "active" : ""}`}>
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setOpen(false)}>{name}</a>
        ))}
      </div>
      <a href="#contact" className="nav-contact">Let's Connect</a>
    </nav>
  );
}