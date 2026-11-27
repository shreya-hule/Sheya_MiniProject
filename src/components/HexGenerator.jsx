import { useEffect, useRef, useState } from "react";
import "./HexGenerator.css";

const randomHex = () =>
  "#" +
  Math.floor(Math.random() * 0x1000000)
    .toString(16)
    .padStart(6, "0")
    .toUpperCase();

const DEFAULT_HINT = "Click the code to copy";

export default function HexGenerator() {
  const [hex, setHex] = useState(randomHex);
  const [hint, setHint] = useState(DEFAULT_HINT);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const generate = () => {
    setHex(randomHex());
    setHint(DEFAULT_HINT);
  };

  const say = (msg) => {
    setHint(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHint(DEFAULT_HINT), 1500);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hex);
      say(`Copied ${hex}`);
    } catch {
      say("Copy failed");
    }
  };

  return (
    <div className="hex-generator">
      <div className="hex-generator__wrap">
        <div><h2>Random Color Palette Generator</h2></div>
        <div className="hex-generator__card">
          <div className="hex-generator__swatch" style={{ background: hex }} />
          <div
            className="hex-generator__code"
            onClick={copy}
            role="button"
            tabIndex={0}
            aria-label="Click to copy hex code"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                copy();
              }
            }}
          >
            {hex}
          </div>
          <div className="hex-generator__hint">{hint}</div>
        </div>
        <button className="hex-generator__button" onClick={generate}>
          Generate
        </button>
      </div>
    </div>
  );
}
