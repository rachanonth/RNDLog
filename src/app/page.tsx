import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://rachanont.com" },
};

export default function HomePage() {
  return (
    <main>
      <div className="message">
        <p className="name" lang="en">Rachanont</p>
        <h1>เว็บไซต์อยู่ระหว่างปรับปรุง</h1>
        <p className="secondary">ขอบคุณที่แวะเข้ามา</p>
      </div>
    </main>
  );
}
