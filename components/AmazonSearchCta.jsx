import React from "react";

export default function AmazonSearchCta({ searchTerm }) {
  const awinId = process.env.NEXT_PUBLIC_AWIN_PUBLISHER_ID;

  const bolTargetUrl = `https://www.bol.com/nl/nl/s/?searchtext=${encodeURIComponent(searchTerm)}`;
  const bolUrl = `https://partner.bol.com/click/click?p=61&t=url&s=${process.env.BOL_SITE_ID}&f=TXL&url=${encodeURIComponent(bolTargetUrl)}`;

  const coolblueTargetUrl = `https://www.coolblue.nl/zoeken?query=${encodeURIComponent(searchTerm)}`;
  const coolblueUrl = `https://www.awin1.com/cread.php?awinaffid=${awinId}&awinmid=13813&ued=${encodeURIComponent(coolblueTargetUrl)}`;

  return (
    <div className="amazonCtaBox">
      <p className="muted">Niet gevonden wat je zoekt?</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.5rem" }}>
        <a
          href={bolUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="btn btn-bol"
          style={{ fontSize: "0.9rem" }}
        >
          Bekijk op bol.com →
        </a>
        <a
          href={coolblueUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="btn btn-coolblue"
          style={{ fontSize: "0.9rem" }}
        >
          Bekijk op Coolblue →
        </a>
      </div>
    </div>
  );
}
