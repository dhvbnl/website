"use client";

import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";

export default function Share() {
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl(window.location.origin + window.location.pathname);
  }, []);

  return (
    <section className="mt-7 text-center">
      <h2 className="font-serif text-2xl">Scan for the player briefing</h2>
      {url && (
        <>
          <QRCodeSVG className="mx-auto my-4" value={url} size={232} level="M" marginSize={4} title="Open the player briefing" />
          <a className="block break-all text-sm" href={url}>{url}</a>
          <button className="mt-4 rounded-full border px-5 py-2 print:hidden" onClick={() => window.print()}>Print QR code</button>
        </>
      )}
    </section>
  );
}
