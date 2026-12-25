<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="es">
      <head>
        <title><xsl:value-of select="/rss/channel/title"/> — RSS</title>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <link rel="icon" type="image/png" href="/favicon.png?v=wolf"/>
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            padding: 32px 20px;
            background: #F8FAFC;
            color: #0F1D40;
            font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
            line-height: 1.6;
          }
          .wrap {
            max-width: 720px;
            margin: 0 auto;
          }
          .banner {
            background: #0F1D40;
            color: #FFFFFF;
            border-radius: 16px;
            padding: 24px 28px;
            margin-bottom: 24px;
          }
          .kicker {
            font-family: ui-monospace, Consolas, monospace;
            font-size: 11px;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #FB923C;
            margin-bottom: 8px;
          }
          .banner h1 {
            margin: 0 0 8px 0;
            font-size: 22px;
            line-height: 1.25;
          }
          .banner p {
            margin: 0 0 16px 0;
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }
          .url-box {
            display: inline-block;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.18);
            border-radius: 8px;
            padding: 8px 14px;
            font-family: ui-monospace, Consolas, monospace;
            font-size: 13px;
            color: #FFFFFF;
          }
          .card {
            background: #FFFFFF;
            border-radius: 16px;
            padding: 24px 28px;
            box-shadow: 0 0 0 1px rgba(15, 29, 64, 0.08);
          }
          .card h2 {
            margin: 0 0 16px 0;
            font-size: 13px;
            font-family: ui-monospace, Consolas, monospace;
            text-transform: uppercase;
            letter-spacing: 0.12em;
            color: #475569;
          }
          .item {
            padding: 16px 0;
            border-top: 1px solid rgba(15, 29, 64, 0.08);
          }
          .item:first-of-type { border-top: none; padding-top: 4px; }
          .item a {
            color: #0F1D40;
            font-weight: 700;
            font-size: 17px;
            text-decoration: none;
          }
          .item a:hover { color: #1D70D8; }
          .item p {
            margin: 6px 0 0 0;
            font-size: 14px;
            color: #475569;
          }
          .date {
            font-family: ui-monospace, Consolas, monospace;
            font-size: 11px;
            color: #C2410C;
            margin-bottom: 4px;
          }
          .empty {
            font-size: 14px;
            color: #475569;
            margin: 0;
          }
          .footer {
            margin-top: 20px;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            font-family: ui-monospace, Consolas, monospace;
            font-size: 12px;
          }
          .footer a {
            color: #1D70D8;
            text-decoration: none;
            font-weight: 600;
          }
          .footer a:hover { color: #0F1D40; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="banner">
            <div class="kicker">Feed RSS 2.0 · SimonHL Venture Lab</div>
            <h1><xsl:value-of select="/rss/channel/title"/></h1>
            <p>
              Este archivo es un feed RSS. Copia esta dirección y pégala en tu lector favorito (Feedly, NetNewsWire, Reeder, Inoreader) para recibir cada nueva nota del jardín automáticamente.
            </p>
            <div class="url-box">https://simonhl.com/rss.xml</div>
          </div>

          <div class="card">
            <h2>Entradas publicadas en el feed</h2>
            <xsl:choose>
              <xsl:when test="count(/rss/channel/item) &gt; 0">
                <xsl:for-each select="/rss/channel/item">
                  <div class="item">
                    <div class="date"><xsl:value-of select="pubDate"/></div>
                    <a>
                      <xsl:attribute name="href"><xsl:value-of select="link"/></xsl:attribute>
                      <xsl:value-of select="title"/>
                    </a>
                    <p><xsl:value-of select="description"/></p>
                  </div>
                </xsl:for-each>
              </xsl:when>
              <xsl:otherwise>
                <p class="empty">
                  El feed RSS está activo y listo. En cuanto brote la primera semilla pública en <strong>Desde el jardín</strong>, aparecerá aquí automáticamente y llegará a tu lector RSS.
                </p>
              </xsl:otherwise>
            </xsl:choose>
          </div>

          <div class="footer">
            <a href="/blog/">← Ir a Desde el jardín</a>
            <a href="/">Volver al inicio →</a>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
