export default function Rechtsseite({ titel, html }: { titel: string; html: string }) {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "28px 20px 72px" }}>
      <link rel="stylesheet" href="/haus-v4/gestalt.css" />
      <div className="rk">
        <a className="im" href="/" aria-label="ImmoShare, zur Startseite">
          <img src="/haus-v4/bilder/zeichen.svg" alt="" style={{ height: 46 }} />
          <span>
            <b>ImmoShare</b>
            <small>Projektentwicklung, Real Estate Investment</small>
          </span>
        </a>
        <span className="plus" aria-hidden="true">+</span>
        <a className="sc" href="https://shams-consult.de/" target="_blank" rel="noopener">
          <img className="dunkel-n" src="/haus-v4/bilder/shams.webp" alt="Shams Consult, Architektur und Stadtplanung" />
          <img className="hell-n" src="/haus-v4/bilder/shams_hell.webp" alt="" />
        </a>
      </div>
      <h1 style={{ fontSize: 32, margin: "36px 0 20px" }}>{titel}</h1>
      <div className="recht" style={{ padding: 0, overflow: "visible" }} dangerouslySetInnerHTML={{ __html: html }} />
      <p style={{ marginTop: 36 }}>
        <a href="/">Zur Startseite</a>
      </p>
    </main>
  );
}
