// Yazdırılabilir / PDF Rapor Çıktısı
export function exportReportPdf(title,htmlContent){
 const w = window.open('','_blank','noopener,noreferrer');
 if(!w){ window.print(); return; }
 w.document.write(`<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${title}</title>
 <style>
  body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#1c222b;background:#fff;max-width:720px;margin:32px auto;padding:0 24px;line-height:1.7;font-size:14px}
  h1{font-size:24px;margin:0 0 8px;padding-bottom:10px;border-bottom:2px solid #a6741e}
  h2{font-size:17px;margin:22px 0 8px;color:#1c222b}
  p{margin:8px 0 12px}
  .pills{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 18px}
  .pill{display:inline-block;padding:4px 10px;border-radius:999px;background:#f4f2ec;font-size:12px;font-weight:600}
  .lead-box{padding:12px 16px;border-left:3px solid #a6741e;background:#faf8f3;margin:14px 0 22px}
  .facts{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:16px 0;font-size:13px}
  .note{margin-top:28px;padding-top:10px;border-top:1px solid #e2e5e9;font-size:11px;color:#5a6370}
  button,.no-print,details.tech{display:none!important}
  @media print{body{margin:0;padding:0}}
 </style></head><body>
 <h1>${title}</h1>
 ${htmlContent}
 <p class="note">Bu rapor yalnız tarayıcında hesaplandı; bilgilerin hiçbir yere gönderilmedi. Sembolik yorumlar bilimsel öngörü değildir.</p>
 <script>window.onload=function(){window.print();};</script>
 </body></html>`);
 w.document.close();
}
