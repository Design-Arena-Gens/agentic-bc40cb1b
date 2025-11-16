"use client";

export default function PrintAction() {
  return (
    <button
      type="button"
      className="cta-bar__cta"
      onClick={() => {
        window.print();
      }}
    >
      Print / Save as PDF
    </button>
  );
}
