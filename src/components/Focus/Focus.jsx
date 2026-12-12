import "./Focus.css";

const AREAS = [
  {
    title: "Information Security",
    text: "Keeping information confidential and intact – from classic ciphers and Enigma-style codebreaking to hiding data in plain sight with steganography.",
  },
  {
    title: "Network Security",
    text: "How traffic flows, where it is exposed and how to reduce the attack surface – put into practice with a self-hosted server published through a Cloudflare Tunnel instead of port forwarding.",
  },
  {
    title: "Pentesting",
    text: "Looking at systems from an attacker's perspective to understand how they can be secured. My hands-on practice happens on TryHackMe.",
  },
];

export default function Focus() {
  return (
    <section className="section" id="focus" aria-labelledby="focus-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow-index">01</span>Focus
          </p>
          <h2 id="focus-title" className="section-title">
            Where my interest in security <span className="serif">lies.</span>
          </h2>
        </header>

        <ol className="focus-list">
          {AREAS.map((area, i) => (
            <li key={area.title} className="focus-item" data-reveal style={{ "--i": i }}>
              <span className="focus-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="focus-title">{area.title}</h3>
              <p className="focus-text">{area.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
