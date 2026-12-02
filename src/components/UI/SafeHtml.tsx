"use client";

import DOMPurify from "dompurify";
import { useEffect, useState } from "react";

type TProps = {
  html?: string | null;
  className?: string;
};

/*
 Renders user-written HTML (post descriptions) safely.
 DOMPurify needs a browser `window`, so it cannot run during server rendering
 (it used to throw "sanitize is not a function" there). The HTML is cleaned
 after the component mounts in the browser; the server renders an empty div,
 which keeps server and browser output identical (no hydration mismatch).
*/
export default function SafeHtml({ html, className }: TProps) {
  const [cleanHtml, setCleanHtml] = useState("");

  useEffect(() => {
    setCleanHtml(html ? DOMPurify.sanitize(html) : "");
  }, [html]);

  return (
    <div className={className} dangerouslySetInnerHTML={{ __html: cleanHtml }} />
  );
}
