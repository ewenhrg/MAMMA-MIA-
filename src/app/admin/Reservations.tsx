"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  PAYMENT_BOXES,
  cancelledOf,
  dueAfter,
  paidByBox,
  ticketCode,
  waysPaid,
  type PaymentBox,
  type Reservation,
} from "@/lib/reservations/types";
import { accountsOf, overpaidBy } from "@/lib/reservations/accounting";
import { Accounting, euros } from "./Accounting";

/** An amount as written in the English tickets and WhatsApp messages: "1,200 €", "70.50 €". */
const euro = (value: number) =>
  `${value.toLocaleString("en-GB", {
    minimumFractionDigits: Math.round(value * 100) % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })} €`;

/** Customer-facing copy (ticket and WhatsApp message) is English only. */
const TICKET = {
  title: "New Year’s Eve",
  date: "Thursday 31 December 2026, from 9 pm",
  guest: "Booked in the name of",
  guests: (n: number) => `${n} ${n > 1 ? "guests" : "guest"}`,
  paid: "Already paid",
  due: "Left to pay at the door",
  door: "Please show this ticket at the entrance.",
  message: (r: Reservation) =>
    `Hello ${r.firstName}, here is your ticket for New Year’s Eve at Mamma Mia Beach Club, Thursday 31 December from 9 pm.\n` +
    `Ticket ${ticketCode(r.number)}: ${r.guests} guest(s), paid ${euro(r.paid)}, left to pay at the door ${euro(r.due)}.\n` +
    `See you soon!`,
};

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

async function readJson<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

/* --------------------------------------------------------------- ticket */

const cssFont = (variable: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(variable).trim() || fallback;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/** Draws the ticket at 1080 × 1500 and returns it as a one-page PDF, in the poster's night-and-gold style. */
async function drawTicket(r: Reservation): Promise<Blob> {
  const t = TICKET;
  const W = 1080;
  const H = 1500;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  const display = cssFont("--font-forum", "Georgia, serif");
  const text = cssFont("--font-inter", "Arial, sans-serif");
  await Promise.all([
    document.fonts.load(`80px ${display}`),
    document.fonts.load(`600 40px ${text}`),
    document.fonts.load(`400 40px ${text}`),
  ]).catch(() => undefined);

  const bg = ctx.createRadialGradient(W / 2, 380, 80, W / 2, 700, 1100);
  bg.addColorStop(0, "#15394a");
  bg.addColorStop(1, "#061820");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const gold = ctx.createLinearGradient(0, 0, W, H);
  gold.addColorStop(0, "#f3d48a");
  gold.addColorStop(0.5, "#d6a84e");
  gold.addColorStop(1, "#a97a2c");

  // Double frame.
  ctx.strokeStyle = gold;
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(58, 58, W - 116, H - 116);

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  try {
    const logo = await loadImage("/brand/logo-beach-club.png");
    const lw = 360;
    ctx.drawImage(logo, (W - lw) / 2, 110, lw, (lw * logo.height) / logo.width);
  } catch {
    ctx.fillStyle = gold;
    ctx.font = `64px ${display}`;
    ctx.fillText("MAMMA MIA", W / 2, 200);
  }

  ctx.fillStyle = "#f6f1e4";
  ctx.font = `58px ${display}`;
  ctx.fillText(t.title, W / 2, 400);

  ctx.fillStyle = gold;
  ctx.font = `200px ${display}`;
  ctx.fillText("2027", W / 2, 590);

  ctx.fillStyle = "#e8c77e";
  ctx.font = `500 34px ${text}`;
  ctx.fillText(t.date, W / 2, 660);

  // Perforation line between the event and the guest stub.
  ctx.setLineDash([10, 12]);
  ctx.strokeStyle = "rgba(214,168,78,0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(100, 730);
  ctx.lineTo(W - 100, 730);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#061820";
  for (const x of [40, W - 40]) {
    ctx.beginPath();
    ctx.arc(x, 730, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(246,241,228,0.6)";
  ctx.font = `400 30px ${text}`;
  ctx.fillText(t.guest, W / 2, 810);

  ctx.fillStyle = "#f6f1e4";
  const name = `${r.firstName} ${r.lastName}`;
  let size = 76;
  ctx.font = `${size}px ${display}`;
  while (ctx.measureText(name).width > W - 220 && size > 36) {
    size -= 4;
    ctx.font = `${size}px ${display}`;
  }
  ctx.fillText(name, W / 2, 900);

  ctx.fillStyle = "rgba(246,241,228,0.75)";
  ctx.font = `400 32px ${text}`;
  ctx.fillText(`${t.guests(r.guests)}   |   ${r.phone}`, W / 2, 960);

  // Two amount boxes.
  const boxes: [string, string, boolean][] = [
    [t.paid, euro(r.paid), false],
    [t.due, euro(r.due), true],
  ];
  const bw = 400;
  const bh = 190;
  const gap = 40;
  const bx = (W - (bw * 2 + gap)) / 2;
  boxes.forEach(([label, value, strong], i) => {
    const x = bx + i * (bw + gap);
    const y = 1030;
    ctx.fillStyle = strong ? "rgba(214,168,78,0.16)" : "rgba(255,255,255,0.05)";
    ctx.strokeStyle = strong ? gold : "rgba(214,168,78,0.4)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, bw, bh, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(246,241,228,0.7)";
    ctx.font = `400 26px ${text}`;
    ctx.fillText(label, x + bw / 2, y + 62);
    ctx.fillStyle = strong ? "#f3d48a" : "#f6f1e4";
    ctx.font = `600 58px ${text}`;
    ctx.fillText(value, x + bw / 2, y + 145);
  });

  ctx.fillStyle = gold;
  ctx.font = `600 40px ${text}`;
  ctx.fillText(`N° ${ticketCode(r.number)}`, W / 2, 1310);

  ctx.fillStyle = "rgba(246,241,228,0.7)";
  ctx.font = `400 28px ${text}`;
  ctx.fillText(t.door, W / 2, 1362);
  ctx.fillStyle = "rgba(246,241,228,0.45)";
  ctx.font = `400 24px ${text}`;
  ctx.fillText("Mamma Mia Beach Club, Hurghada  |  +20 120 818 5554", W / 2, 1408);

  const jpeg = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("toBlob"))), "image/jpeg", 0.93),
  );
  return jpegToPdf(
    new Uint8Array(await jpeg.arrayBuffer()),
    W,
    H,
    `Ticket ${ticketCode(r.number)} - ${r.firstName} ${r.lastName}`,
  );
}

/**
 * Wraps one JPEG in a single-page PDF (page = 540 × 750 pt for the
 * 1080 × 1500 ticket). Hand-built so no PDF library is needed.
 */
function jpegToPdf(jpeg: Uint8Array, width: number, height: number, title: string): Blob {
  const pageW = width / 2;
  const pageH = height / 2;
  const encoder = new TextEncoder();
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (chunk: Uint8Array | string) => {
    const bytes = typeof chunk === "string" ? encoder.encode(chunk) : chunk;
    parts.push(bytes);
    length += bytes.length;
  };
  const object = (body: string) => {
    offsets.push(length);
    push(`${offsets.length} 0 obj\n${body}\nendobj\n`);
  };

  const content = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im0 Do Q`;
  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  object("<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /DisplayDocTitle true >> >>");
  object("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  object(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
      "/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>",
  );
  offsets.push(length);
  push(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
  );
  push(jpeg);
  push("\nendstream\nendobj\n");
  object(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);

  // Title as UTF-16BE hex, so accents and Cyrillic names display correctly.
  const utf16 = Array.from(title)
    .flatMap((ch) => {
      const code = ch.codePointAt(0) ?? 63;
      return code > 0xffff ? [0x3f] : [code];
    })
    .map((code) => code.toString(16).padStart(4, "0"))
    .join("");
  object(`<< /Title <FEFF${utf16}> >>`);

  const xref = length;
  push(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`);
  offsets.forEach((offset) => push(`${String(offset).padStart(10, "0")} 00000 n \n`));
  push(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF`);

  return new Blob(parts as BlobPart[], { type: "application/pdf" });
}

const waNumber = (phone: string) => phone.replace(/\D/g, "").replace(/^00/, "");

/* ----------------------------------------------------------------- list */

/** "1 client", "2 clients". */
const count = (n: number, noun: string) => `${n} ${noun}${n > 1 ? "s" : ""}`;

const sumUp = (items: Reservation[]) =>
  items.reduce(
    (sum, r) => ({ guests: sum.guests + r.guests, paid: sum.paid + r.paid, due: sum.due + r.due }),
    { guests: 0, paid: 0, due: 0 },
  );

/** Opens an A4 page in a new tab; the print dialog saves it as PDF. The lists are for the team, so in French. */
function openPrintPage(title: string, items: Reservation[], body: string) {
  const printed = new Date().toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" });
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<title>${title}</title>
<style>
  @page { size: A4; margin: 14mm; }
  body { font: 11pt/1.4 Arial, sans-serif; color: #10232c; }
  h1 { font-size: 18pt; margin: 0; }
  p { margin: 4px 0 14px; color: #4a5d65; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border-bottom: 1px solid #d5dadc; padding: 7px 6px; text-align: left; }
  th { background: #0b2530; color: #fff; font-size: 9.5pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  td.n, th.n { text-align: right; white-space: nowrap; }
  td.box { width: 14mm; }
  table.list { font-size: 10pt; }
  table.list th { white-space: normal; }
  table.list td:first-child { white-space: nowrap; }
  table.summary { width: 110mm; }
  tr.total td { font-weight: 700; border-bottom-color: #0b2530; }
  table.checks, table.ledger { font-size: 10pt; }
  table.totals { width: 90mm; margin: 24px 0 0 auto; break-inside: avoid; }
  p.note { margin: 6px 0 0 auto; width: 90mm; }
  h2 { font-size: 13pt; margin: 22px 0 6px; break-after: avoid; }
  tr { break-inside: avoid; }
  tfoot td { font-weight: 700; border-top: 2px solid #0b2530; }
</style></head><body>
<h1>Nouvel An 2027, Mamma Mia Beach Club</h1>
<p>Jeudi 31 décembre 2026, à partir de 21 h. ${count(items.length, "réservation")}, ${count(sumUp(items).guests, "personne")}. Imprimé le ${printed}.</p>
${body}<script>window.onload = function () { window.print(); };</script>
</body></html>`;
  const win = window.open("", "_blank");
  if (!win) return false;
  win.document.open();
  win.document.write(html);
  win.document.close();
  return true;
}

/** "Payé en cash", "Payé 150 € en cash et 50 € par link"..., or nothing when no box is ticked. */
const paymentText = (r: Reservation) => {
  const boxes = waysPaid(r);
  const amounts = boxes.length > 1 ? paidByBox(r) : null;
  const ways = boxes.map(({ name, how }) => (amounts ? `${euros(amounts[name] ?? 0)} ${how}` : how));
  const paid = ways.length > 0 ? `Payé ${new Intl.ListFormat("fr-FR").format(ways)}` : "";
  if (!r.noShow) return paid;
  return paid ? `${paid}, pas venu` : "Pas venu";
};

/**
 * Amounts already paid, one line per payment box, then all together. What is
 * paid but cannot be put in a box has a line of its own, and the deposits of
 * guests who did not come, already in the totals, are recalled at the end.
 */
const paymentTotals = (items: Reservation[]) => {
  const { boxes, noAmount, noBox, noShows, deposits, received } = accountsOf(items);
  const lines = boxes.map(({ label, amount }) => ({ label: `Total ${label.toLowerCase()}`, amount }));
  if (noAmount.length > 0) {
    lines.push({ label: `Montant pas entré (${count(noAmount.length, "client")})`, amount: sumUp(noAmount).paid });
  }
  if (noBox.length > 0) {
    lines.push({ label: `Mode de paiement pas coché (${count(noBox.length, "client")})`, amount: sumUp(noBox).paid });
  }
  const all = `Total ${PAYMENT_BOXES.map(({ label }) => label.toLowerCase()).join(" + ")}`;
  return `<table class="totals">
  <tbody>${lines.map(({ label, amount }) => `<tr><td>${label}</td><td class="n">${euros(amount)}</td></tr>`).join("")}</tbody>
  <tfoot><tr><td>${all}</td><td class="n">${euros(received)}</td></tr></tfoot>
</table>${
    deposits > 0
      ? `<p class="note">Acomptes des pas venus (${count(noShows.filter((r) => r.paid > 0).length, "client")}), déjà comptés dans ces totaux : ${euros(deposits)}</p>`
      : ""
  }`;
};

/** A guest list with amounts, then the payment totals: every booking unless told otherwise. */
function printList(items: Reservation[], title = "Nouvel-An-2027-liste-clients", heading = "") {
  const totals = sumUp(items);
  const rows = items
    .map(
      (r) => `<tr>
        <td>${ticketCode(r.number)}</td>
        <td>${escapeHtml(r.lastName)}</td>
        <td>${escapeHtml(r.firstName)}</td>
        <td>${escapeHtml(r.phone)}</td>
        <td class="n">${r.guests}</td>
        <td class="n">${euros(r.paid)}</td>
        <td>${paymentText(r)}</td>
        <td class="n">${euros(r.due)}</td>
        <td class="box"></td>
      </tr>`,
    )
    .join("");
  return openPrintPage(
    title,
    items,
    `${heading ? `<h2>${heading}</h2>` : ""}<table class="list">
  <thead><tr><th>Ticket</th><th>Nom</th><th>Prénom</th><th>Téléphone</th><th class="n">Pers.</th><th class="n">Payé</th><th>Paiement</th><th class="n">Reste à payer</th><th>Arrivé</th></tr></thead>
  <tbody>${rows}</tbody>
  <tfoot><tr><td colspan="4">Total</td><td class="n">${totals.guests}</td><td class="n">${euros(totals.paid)}</td><td></td><td class="n">${euros(totals.due)}</td><td></td></tr></tfoot>
</table>
${paymentTotals(items)}`,
  );
}

/** The accounts: totals, what is left to check, then every booking with its amounts. */
function printAccounts(items: Reservation[]) {
  const accounts = accountsOf(items);
  const { boxes, unsorted, received, due, overpaid, expected } = accounts;
  const amount = (value: number) => `<td class="n">${euros(value)}</td>`;
  const unlessZero = (value: number) => (value > 0 ? amount(value) : "<td></td>");
  const guest = (r: Reservation) =>
    `<td>${ticketCode(r.number)}</td><td>${escapeHtml(r.firstName)} ${escapeHtml(r.lastName)}${r.noShow ? " (pas venu)" : ""}</td>`;

  const summary = [
    ...boxes.map(({ label, amount: value }) => ({ label, value })),
    ...(unsorted > 0 ? [{ label: "Payé, mode à préciser", value: unsorted }] : []),
    { label: "Total encaissé", value: received, total: true },
    { label: "Reste à encaisser", value: due },
    ...(overpaid > 0 ? [{ label: "Payé en trop", value: -overpaid }] : []),
    { label: "Total attendu", value: expected, total: true },
    ...(accounts.noShows.length > 0
      ? [
          { label: `Pas venus (${accounts.noShows.length}), acomptes déjà comptés`, value: accounts.deposits },
          { label: `Pas venus (${accounts.noShows.length}), reste annulé`, value: accounts.cancelled },
        ]
      : []),
  ];
  const checks = [
    ...accounts.owing.map((r) => ({ r, what: "Reste à payer", value: r.due })),
    ...accounts.noBox.map((r) => ({ r, what: "Mode de paiement pas coché", value: r.paid })),
    ...accounts.noAmount.map((r) => ({ r, what: "Montant pas entré", value: r.paid })),
    ...accounts.tooMuch.map((r) => ({ r, what: "Payé plus que prévu", value: overpaidBy(r) })),
  ];

  return openPrintPage(
    "Nouvel-An-2027-comptabilite",
    items,
    `<h2>Comptabilité</h2>
<table class="summary">
  <tbody>${summary
    .map(({ label, value, total }) => `<tr${total ? ' class="total"' : ""}><td>${label}</td>${amount(value)}</tr>`)
    .join("")}</tbody>
</table>
<h2>À vérifier (${checks.length})</h2>
${
  checks.length === 0
    ? "<p>Rien : chaque client a payé et chaque montant est rangé.</p>"
    : `<table class="checks">
  <thead><tr><th>Ticket</th><th>Client</th><th>Téléphone</th><th>À vérifier</th><th class="n">Montant</th></tr></thead>
  <tbody>${checks
    .map(({ r, what, value }) => `<tr>${guest(r)}<td>${escapeHtml(r.phone)}</td><td>${what}</td>${amount(value)}</tr>`)
    .join("")}</tbody>
</table>`
}
<h2>Toutes les réservations</h2>
<table class="ledger">
  <thead><tr><th>Ticket</th><th>Client</th><th class="n">Attendu</th>${boxes
    .map(({ label }) => `<th class="n">${label}</th>`)
    .join("")}<th class="n">À préciser</th><th class="n">Reste à payer</th></tr></thead>
  <tbody>${items
    .map((r) => {
      const split = paidByBox(r);
      const sorted = split !== null && waysPaid(r).length > 0;
      return `<tr>${guest(r)}${amount(r.paid + r.due - overpaidBy(r))}${boxes
        .map(({ name }) => unlessZero(split?.[name] ?? 0))
        .join("")}${unlessZero(sorted ? 0 : r.paid)}${unlessZero(r.due)}</tr>`;
    })
    .join("")}</tbody>
  <tfoot><tr><td colspan="2">Total</td>${[expected, ...boxes.map((box) => box.amount), unsorted, due].map(amount).join("")}</tr></tfoot>
</table>`,
  );
}

/** Bookings with at least something paid, whether a deposit or the full amount, or ticked as paid. */
const withPayment = (items: Reservation[]) => items.filter((r) => r.paid > 0 || waysPaid(r).length > 0);

/** Bookings grouped by party size, smallest first. */
const byPartySize = (items: Reservation[]) => {
  const groups = new Map<number, Reservation[]>();
  for (const r of items) groups.set(r.guests, [...(groups.get(r.guests) ?? []), r]);
  return [...groups.entries()].sort(([a], [b]) => a - b);
};

/** Table plan: how many tables of 2, 3, 4..., then who sits at each. */
function printTables(items: Reservation[]) {
  const groups = byPartySize(items);
  const summary = groups
    .map(
      ([size, list]) =>
        `<tr><td>Table de ${size}</td><td class="n">${list.length}</td><td class="n">${size * list.length}</td></tr>`,
    )
    .join("");
  const details = groups
    .map(
      ([size, list]) => `<h2>Tables de ${size} (${list.length})</h2>
<table>
  <thead><tr><th>Ticket</th><th>Nom</th><th>Prénom</th><th>Téléphone</th><th>Arrivé</th></tr></thead>
  <tbody>${list
    .map(
      (r) =>
        `<tr><td>${ticketCode(r.number)}</td><td>${escapeHtml(r.lastName)}</td><td>${escapeHtml(r.firstName)}</td><td>${escapeHtml(r.phone)}</td><td class="box"></td></tr>`,
    )
    .join("")}</tbody>
</table>`,
    )
    .join("\n");
  return openPrintPage(
    "Nouvel-An-2027-tables",
    items,
    `<table>
  <thead><tr><th>Taille</th><th class="n">Nombre de tables</th><th class="n">Personnes</th></tr></thead>
  <tbody>${summary}</tbody>
  <tfoot><tr><td>Total</td><td class="n">${items.length}</td><td class="n">${sumUp(items).guests}</td></tr></tfoot>
</table>
${details}`,
  );
}

/* ------------------------------------------------------------ component */

const field =
  "min-h-12 rounded-2xl border border-cream/15 bg-white/5 px-4 text-cream outline-none focus:border-gold";

const EDIT_FIELDS = [
  { name: "firstName", label: "Prénom", type: "text" },
  { name: "lastName", label: "Nom", type: "text" },
  { name: "phone", label: "Téléphone, avec l'indicatif", type: "tel" },
  { name: "guests", label: "Nombre de personnes", type: "number", min: 1, max: 50 },
  { name: "paid", label: "Montant payé (€)", type: "number", min: 0, step: "0.01" },
  { name: "due", label: "Reste à payer sur place (€)", type: "number", min: 0, step: "0.01" },
] as const;

/** Edits one booking in place. The ticket is drawn from the booking, so it follows. */
function EditForm({
  reservation: r,
  onSaved,
  onCancel,
}: {
  reservation: Reservation;
  onSaved: (items: Reservation[]) => void;
  onCancel: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/reservations?id=${encodeURIComponent(r.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await readJson<{ reservations?: Reservation[]; error?: string }>(response);
      if (!response.ok || !data?.reservations) {
        setError(data?.error || "Modification impossible.");
        return;
      }
      onSaved(data.reservations);
    } catch {
      setError("Connexion impossible. Réessayez.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:col-span-2">
      <p className="text-sm font-semibold text-gold">Modifier {ticketCode(r.number)}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {EDIT_FIELDS.map(({ name, label, ...input }) => (
          <label key={name} className="flex flex-col gap-2">
            <span className="t-label text-cream/45">{label}</span>
            <input name={name} defaultValue={r[name]} required autoComplete="off" className={field} {...input} />
          </label>
        ))}
      </div>
      {error ? <p role="alert" className="text-sm text-sunset">{error}</p> : null}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={busy} className="btn btn--primary">
          {busy ? "Enregistrement…" : "Enregistrer les modifications"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onCancel}
          className="rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/70 hover:border-gold hover:text-gold"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}

/** Asks how much was paid through each ticked box. */
function SplitForm({ reservation: r, onSaved }: { reservation: Reservation; onSaved: (items: Reservation[]) => void }) {
  const ways = waysPaid(r);
  const [amounts, setAmounts] = useState<Partial<Record<PaymentBox, string>>>(() =>
    Object.fromEntries(ways.map(({ name }) => [name, r.split?.[name]?.toString() ?? ""])),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const values = ways.map(({ name }) => amounts[name] ?? "");
  const filled = values.every((value) => value !== "");
  const paid = values.reduce((sum, value) => sum + Number(value), 0);
  const saved = paidByBox(r);
  // An amount only deduced from a single box can still be entered and saved.
  const entered = ways.every(({ name }) => r.split?.[name] !== undefined);
  const upToDate = entered && saved !== null && ways.every(({ name }) => Number(amounts[name]) === saved[name]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/reservations?id=${encodeURIComponent(r.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ split: Object.fromEntries(ways.map(({ name }, i) => [name, values[i]])) }),
      });
      const data = await readJson<{ reservations?: Reservation[]; error?: string }>(response);
      if (!response.ok || !data?.reservations) {
        setError(data?.error || "Enregistrement impossible. Réessayez.");
        return;
      }
      onSaved(data.reservations);
    } catch {
      setError("Connexion impossible. Réessayez.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-3 grid gap-3 rounded-2xl border border-gold/40 p-4">
      <div className="flex flex-wrap gap-3">
        {ways.map(({ name, question }) => (
          <label key={name} className="flex flex-col gap-1 text-sm text-cream/70">
            {question}
            <span className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                step="0.01"
                inputMode="decimal"
                required
                value={amounts[name] ?? ""}
                onChange={(e) => setAmounts((current) => ({ ...current, [name]: e.target.value }))}
                className={`${field} w-28`}
              />
              €
            </span>
          </label>
        ))}
      </div>
      {upToDate ? (
        <p role="status" className="text-sm text-gold">{ways.length > 1 ? "Montants enregistrés." : "Montant enregistré."}</p>
      ) : (
        <>
          {filled ? (
            <p className="text-sm text-cream/70">
              Payé en tout {euros(paid)}, reste sur place {euros(dueAfter(r, paid))}
            </p>
          ) : saved && ways.length === 1 ? (
            <p className="text-sm text-cream/70">
              Compté pour l&apos;instant : {euros(r.paid)} {ways[0].how}.
            </p>
          ) : null}
          <button type="submit" disabled={busy} className="btn btn--primary w-fit">
            {busy ? "Enregistrement…" : ways.length > 1 ? "Enregistrer les montants" : "Enregistrer le montant"}
          </button>
        </>
      )}
      {error ? <p role="alert" className="text-sm text-sunset">{error}</p> : null}
    </form>
  );
}

export function Reservations() {
  const [items, setItems] = useState<Reservation[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const [editingId, setEditingId] = useState("");
  const [editedId, setEditedId] = useState("");
  const [savingIds, setSavingIds] = useState<string[]>([]);
  const [unsavedId, setUnsavedId] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("1");
  const [paid, setPaid] = useState("");
  const [due, setDue] = useState("");

  const load = useCallback(async () => {
    const response = await fetch("/api/admin/reservations", { cache: "no-store" });
    const data = await readJson<{ reservations?: Reservation[]; error?: string }>(response);
    if (!response.ok || !data?.reservations) {
      setError(data?.error || "Impossible de charger les réservations.");
      return;
    }
    setItems(data.reservations);
  }, []);

  useEffect(() => {
    load().catch(() => setError("Impossible de charger les réservations."));
  }, [load]);

  const onCreate = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, phone, guests, paid: paid || 0, due: due || 0 }),
      });
      const data = await readJson<{ reservations?: Reservation[]; error?: string }>(response);
      if (!response.ok || !data?.reservations) {
        setError(data?.error || "Enregistrement impossible.");
        return;
      }
      setItems(data.reservations);
      setFirstName("");
      setLastName("");
      setPhone("");
      setGuests("1");
      setPaid("");
      setDue("");
      setMessage(`Réservation de ${firstName} ${lastName} enregistrée.`);
    } finally {
      setBusy(false);
    }
  };

  /**
   * Saves a box as soon as it is clicked. Only this booking is updated
   * on screen, so ticking several guests in a row never undoes another one.
   */
  const onBox = async (r: Reservation, box: PaymentBox | "noShow", ticked: boolean) => {
    const show = (change: Partial<Reservation>) =>
      setItems((current) => current.map((item) => (item.id === r.id ? { ...item, ...change } : item)));
    setSavingIds((ids) => [...ids, r.id]);
    setUnsavedId("");
    show({ [box]: ticked });
    try {
      const response = await fetch(`/api/admin/reservations?id=${encodeURIComponent(r.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [box]: ticked }),
      });
      const data = await readJson<{ reservations?: Reservation[] }>(response);
      const saved = data?.reservations?.find((item) => item.id === r.id);
      if (!response.ok || !saved) throw new Error(`HTTP ${response.status}`);
      show(saved);
    } catch {
      show({ [box]: r[box] });
      setUnsavedId(r.id);
    } finally {
      setSavingIds((ids) => ids.filter((id) => id !== r.id));
    }
  };

  const onDelete = async (r: Reservation) => {
    if (!confirm(`Supprimer la réservation ${ticketCode(r.number)} de ${r.firstName} ${r.lastName} ?`)) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/reservations?id=${encodeURIComponent(r.id)}`, {
        method: "DELETE",
      });
      const data = await readJson<{ reservations?: Reservation[]; error?: string }>(response);
      if (!response.ok || !data?.reservations) {
        setError(data?.error || "Suppression impossible.");
        return;
      }
      setItems(data.reservations);
      setMessage("Réservation supprimée.");
    } finally {
      setBusy(false);
    }
  };

  /**
   * Opens the PDF ticket in a new browser tab, where it can be downloaded.
   * The tab is opened before drawing, while the click still counts, so pop-up
   * blockers let it through; if it is blocked anyway, the file downloads.
   */
  const onTicket = async (r: Reservation) => {
    setError("");
    setMessage("");
    const tab = window.open("", "_blank");
    try {
      const blob = await drawTicket(r);
      const url = URL.createObjectURL(blob);
      setTimeout(() => URL.revokeObjectURL(url), 10 * 60 * 1000);
      if (tab) {
        tab.location.href = url;
        setMessage(`Ticket ${ticketCode(r.number)} ouvert dans un nouvel onglet.`);
        return;
      }
      const link = document.createElement("a");
      link.href = url;
      link.download = `ticket-${ticketCode(r.number)}-${r.lastName}.pdf`.replace(/\s+/g, "-");
      link.click();
      setMessage(`Ticket ${ticketCode(r.number)} téléchargé.`);
    } catch {
      tab?.close();
      setError("Le ticket n'a pas pu être créé.");
    }
  };

  const totals = sumUp(items);
  const paidItems = withPayment(items);

  return (
    <section className="mt-16 border-t border-cream/10 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-cream">Réservations du Nouvel An</h2>
          <p className="t-body mt-2 max-w-[56ch] text-cream/55">
            Enregistrez chaque client, puis créez son ticket à lui envoyer sur WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              if (!printList(items)) setError("Autorisez les fenêtres pop-up pour exporter le PDF.");
            }}
            className="btn btn--primary disabled:opacity-40"
          >
            Exporter la liste en PDF
          </button>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              if (!printTables(items)) setError("Autorisez les fenêtres pop-up pour exporter le PDF.");
            }}
            className="btn btn--primary disabled:opacity-40"
          >
            Exporter la liste des tables
          </button>
          <button
            type="button"
            disabled={paidItems.length === 0}
            onClick={() => {
              if (!printList(paidItems, "Nouvel-An-2027-clients-ayant-paye", "Clients ayant déjà payé (acompte ou totalité)"))
                setError("Autorisez les fenêtres pop-up pour exporter le PDF.");
            }}
            className="btn btn--primary disabled:opacity-40"
          >
            Exporter les clients ayant payé ({paidItems.length})
          </button>
        </div>
      </div>

      {items.length > 0 ? (
        <Accounting
          items={items}
          onExport={() => {
            if (!printAccounts(items)) setError("Autorisez les fenêtres pop-up pour exporter le PDF.");
          }}
        />
      ) : null}

      <form
        onSubmit={onCreate}
        className="mt-8 grid gap-5 rounded-3xl border border-cream/12 bg-white/[0.03] p-6 sm:p-8"
      >
        <h3 className="font-display text-2xl text-cream">Nouveau client</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="t-label text-cream/45">Prénom</span>
            <input value={firstName} onChange={(e) => setFirstName(e.target.value)} required autoComplete="off" className={field} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="t-label text-cream/45">Nom</span>
            <input value={lastName} onChange={(e) => setLastName(e.target.value)} required autoComplete="off" className={field} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="t-label text-cream/45">Téléphone, avec l&apos;indicatif</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              placeholder="+33 6 12 34 56 78"
              autoComplete="off"
              className={field}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="t-label text-cream/45">Nombre de personnes</span>
            <input type="number" min={1} max={50} value={guests} onChange={(e) => setGuests(e.target.value)} required className={field} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="t-label text-cream/45">Montant payé (€)</span>
            <input type="number" min={0} step="0.01" inputMode="decimal" value={paid} onChange={(e) => setPaid(e.target.value)} placeholder="0" className={field} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="t-label text-cream/45">Reste à payer sur place (€)</span>
            <input type="number" min={0} step="0.01" inputMode="decimal" value={due} onChange={(e) => setDue(e.target.value)} placeholder="0" className={field} />
          </label>
        </div>

        {error ? <p className="text-sm text-sunset">{error}</p> : null}
        {message ? <p className="text-sm text-gold">{message}</p> : null}

        <button type="submit" disabled={busy} className="btn btn--primary w-fit">
          {busy ? "Enregistrement…" : "Enregistrer le client"}
        </button>
      </form>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-2xl text-cream">
          Clients ({items.length}) : {totals.guests} pers., payé {euros(totals.paid)}, reste {euros(totals.due)}
        </h3>
        <p className="text-sm text-cream/55">Listes PDF en français, tickets des clients en anglais.</p>
      </div>

      {items.length === 0 ? (
        <p className="t-body mt-4 text-cream/50">Aucune réservation pour le moment.</p>
      ) : (
        <ul className="mt-6 grid gap-3">
          {items.map((r) => (
            <li
              key={r.id}
              id={r.id}
              className="grid scroll-mt-4 gap-3 rounded-3xl border border-cream/12 target:border-gold bg-white/[0.03] p-4 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              {editingId === r.id ? (
                <EditForm
                  reservation={r}
                  onCancel={() => setEditingId("")}
                  onSaved={(next) => {
                    setItems(next);
                    setEditingId("");
                    setEditedId(r.id);
                  }}
                />
              ) : (
                <>
                  <div>
                    <p className="text-sm font-semibold text-gold">{ticketCode(r.number)}</p>
                    <p className="font-display mt-1 text-xl text-cream">
                      {r.firstName} {r.lastName}
                    </p>
                    <p className="mt-1 text-sm text-cream/60">
                      {r.phone}, {r.guests} pers., payé {euros(r.paid)}, reste sur place {euros(r.due)}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {PAYMENT_BOXES.map(({ name, label }) => (
                        <label
                          key={name}
                          className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-cream/20 px-4 text-sm font-semibold text-cream hover:border-gold has-checked:border-gold has-checked:text-gold has-disabled:opacity-60"
                        >
                          <input
                            type="checkbox"
                            checked={r[name] ?? false}
                            disabled={savingIds.includes(r.id)}
                            onChange={(e) => onBox(r, name, e.target.checked)}
                            className="size-5 cursor-pointer accent-gold"
                          />
                          {label}
                        </label>
                      ))}
                      <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-cream/20 px-4 text-sm font-semibold text-cream hover:border-sunset has-checked:border-sunset has-disabled:opacity-60">
                        <input
                          type="checkbox"
                          checked={r.noShow ?? false}
                          disabled={savingIds.includes(r.id)}
                          onChange={(e) => onBox(r, "noShow", e.target.checked)}
                          className="size-5 cursor-pointer accent-sunset"
                        />
                        Pas venu
                      </label>
                    </div>
                    {r.noShow ? (
                      <p role="status" className="mt-2 text-sm text-cream/70">
                        Pas venu : {euros(cancelledOf(r))} de reste annulés.
                      </p>
                    ) : null}
                    {waysPaid(r).length > 0 ? (
                      <SplitForm
                        // A new set of boxes, or an edited amount, starts from what is stored.
                        key={`${waysPaid(r).map(({ name }) => name).join()}:${r.paid}`}
                        reservation={r}
                        onSaved={(next) =>
                          setItems((current) =>
                            current.map((item) => next.find((other) => other.id === r.id && other.id === item.id) ?? item),
                          )
                        }
                      />
                    ) : null}
                    {editedId === r.id ? (
                      <p role="status" className="mt-1 text-sm text-gold">
                        Modifié. Si le client a déjà son ticket, renvoyez-lui le nouveau.
                      </p>
                    ) : null}
                    {unsavedId === r.id ? (
                      <p role="alert" className="mt-1 text-sm text-sunset">
                        La case n&apos;a pas été enregistrée. Réessayez.
                      </p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => onTicket(r)} className="btn btn--primary">
                      Ouvrir le ticket PDF
                    </button>
                    <a
                      href={`https://wa.me/${waNumber(r.phone)}?text=${encodeURIComponent(TICKET.message(r))}`}
                      target="_blank"
                      rel="noopener"
                      className="rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold text-cream hover:border-gold hover:text-gold"
                    >
                      Ouvrir WhatsApp
                    </a>
                    <button
                      type="button"
                      disabled={busy || savingIds.includes(r.id)}
                      onClick={() => {
                        setEditedId("");
                        setEditingId(r.id);
                      }}
                      className="rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold text-cream hover:border-gold hover:text-gold"
                    >
                      Modifier
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => onDelete(r)}
                      className="rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/70 hover:border-sunset hover:text-sunset"
                    >
                      Supprimer
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
