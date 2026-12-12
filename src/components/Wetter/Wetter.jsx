import { useEffect, useState } from "react";
import "./Wetter.css";

const embedUrl = "https://jan-arn.github.io/nimbus/models";

export default function Wetter() {
  const [iframeStatus, setIframeStatus] = useState("loading");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (iframeStatus === "loading") {
        setIframeStatus("failed");
      }
    }, 7000);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [iframeStatus]);

  const handleIframeLoad = () => {
    setIframeStatus("loaded");
  };

  const handleIframeError = () => {
    setIframeStatus("failed");
  };

  return (
    <div className="page wetter">
      <title>Weather · Milan Büki</title>
      <div className="wrap">
        <header className="wetter-head">
          <p className="eyebrow rise">Weather</p>
          <h1 className="page-title rise" style={{ "--i": 1 }}>
            Forecast <span className="serif">models.</span>
          </h1>
          <p className="page-intro rise" style={{ "--i": 2 }}>
            Embedded from{" "}
            <a href={embedUrl} className="text-link" target="_blank" rel="noopener noreferrer">
              Nimbus <span aria-hidden="true">↗</span>
            </a>
            , an external page.
          </p>
        </header>

        <div className="wetter-frame-wrap rise" style={{ "--i": 3 }}>
          {iframeStatus !== "failed" ? (
            <iframe
              title="Nimbus Wetter"
              src={embedUrl}
              className="wetter-frame"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
              loading="lazy"
            />
          ) : (
            <div className="wetter-fallback">
              <p>
                The external page cannot be embedded here because of its own
                security policies.
              </p>
              <a
                href={embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Open in new tab <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
