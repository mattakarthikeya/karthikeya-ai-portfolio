import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";

const introduction = `Hello! I am Karthikeya. Welcome to my portfolio. You can explore it now.`;

export default function Intro({ onComplete }) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function speak() {
    if (!("speechSynthesis" in window)) {
      window.alert("Speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(introduction);
    const voices = window.speechSynthesis.getVoices();
    const indianVoice = voices.find(v => v.lang?.toLowerCase() === "en-in");

    utterance.lang = "en-IN";
    utterance.rate = 0.92;
    utterance.pitch = 1;
    if (indianVoice) utterance.voice = indianVoice;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  function finish() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
    onComplete();
  }

  return (
    <motion.div className="intro-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="intro-content">
        <motion.div
          className="intro-avatar"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >MK</motion.div>
        <p className="eyebrow">WELCOME TO MY DIGITAL WORLD</p>
        <h1>Hello, I'm <span>Karthikeya.</span></h1>
        <p className="intro-text">Welcome to my portfolio. Explore my skills, projects and experience.</p>
        <div className="intro-actions">
          <button className="primary-button" onClick={speak}>
            <Volume2 size={18} /> {speaking ? "Play introduction again" : "Listen to Introduction"}
          </button>
          {speaking && (
            <button className="secondary-button" onClick={() => {
              window.speechSynthesis.cancel();
              setSpeaking(false);
            }}>
              <VolumeX size={18} /> Stop
            </button>
          )}
        </div>
        <button className="skip-button" onClick={finish}>
          Explore Portfolio <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}