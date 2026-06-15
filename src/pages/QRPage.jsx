import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./QRPage.css";

const SITE_URL = "https://english-baby.netlify.app/";

export default function QRPage() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SITE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const svg = document.querySelector(".qr-svg-wrapper svg");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "english-baby-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="qr-page">
      <motion.div
        className="qr-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <button className="qr-back-btn" onClick={() => navigate(-1)}>
          ← Артка
        </button>

        <h1 className="qr-title">QR Code</h1>
        <p className="qr-subtitle">english-baby.netlify.app</p>

        <div className="qr-svg-wrapper">
          <QRCodeSVG
            value={SITE_URL}
            size={260}
            bgColor="#ffffff"
            fgColor="#FF69B4"
            level="H"
            marginSize={2}
          />
        </div>

        <p className="qr-url">{SITE_URL}</p>

        <div className="qr-actions">
          <button className="qr-btn qr-btn--copy" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy Link"}
          </button>
          <button className="qr-btn qr-btn--download" onClick={handleDownload}>
            Download SVG
          </button>
        </div>
      </motion.div>
    </div>
  );
}
