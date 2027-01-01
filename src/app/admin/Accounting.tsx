import { accountsOf, overpaidBy } from "@/lib/reservations/accounting";
import { ticketCode, type Reservation } from "@/lib/reservations/types";

/** An amount as written in French: "1 200 €", "70,50 €". */
export const euros = (value: number) =>
  value.toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Math.round(value * 100) % 100 === 0 ? 0 : 2,
  });

function Line({ label, amount, total = false }: { label: string; amount: number; total?: boolean }) {
  return (
    <tr className={total ? "border-b border-cream/30 text-lg font-semibold text-cream" : "border-b border-cream/10 font-normal text-cream/70"}>
      <th scope="row" className="py-3 pr-4 text-left [font-weight:inherit]">{label}</th>
      <td className="py-3 text-right whitespace-nowrap tabular-nums">{euros(amount)}</td>
    </tr>
  );
}

/** One kind of check, closed until clicked, with a shortcut to each client concerned. */
function Check({
  title,
  help,
  items,
  amount,
}: {
  title: string;
  help: string;
  items: Reservation[];
  amount: (r: Reservation) => number;
}) {
  if (items.length === 0) return null;
  return (
    <details className="group border-b border-cream/10">
      <summary className="flex min-h-12 cursor-pointer items-center gap-3 py-3 text-cream hover:text-gold">
        <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 shrink-0 fill-none stroke-current stroke-2 group-open:rotate-90">
          <path d="m4 2 4 4-4 4" />
        </svg>
        <span className="grow">
          {title} ({items.length})
        </span>
        <span className="whitespace-nowrap tabular-nums">{euros(items.reduce((sum, r) => sum + amount(r), 0))}</span>
      </summary>
      <p className="pb-2 text-sm text-cream/60">{help}</p>
      <ul className="pb-3">
        {items.map((r) => (
          <li key={r.id}>
            <a
              href={`#${r.id}`}
              className="flex min-h-11 items-center gap-3 rounded-xl px-2 text-sm text-cream/80 hover:bg-white/5 hover:text-gold"
            >
              <span className="grow">
                {r.firstName} {r.lastName} <span className="text-cream/50">{ticketCode(r.number)}</span>
              </span>
              <span className="whitespace-nowrap tabular-nums">{euros(amount(r))}</span>
              <span className="underline underline-offset-4">Voir</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** What came in, what is still owed, and the clients to check before closing the accounts. */
export function Accounting({ items, onExport }: { items: Reservation[]; onExport: () => void }) {
  const accounts = accountsOf(items);
  const open = [
    accounts.due > 0 ? `il reste ${euros(accounts.due)} à encaisser` : "",
    accounts.unsorted > 0 ? `${euros(accounts.unsorted)} payés sont à préciser` : "",
    accounts.overpaid > 0 ? `${euros(accounts.overpaid)} sont payés en trop` : "",
  ].filter(Boolean);

  return (
    <section
      aria-labelledby="comptabilite"
      className="mt-8 rounded-3xl border border-cream/12 bg-white/[0.03] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 id="comptabilite" className="font-display text-2xl text-cream">Comptabilité</h3>
          <p className={`mt-2 ${accounts.settled ? "text-gold" : "text-cream/70"}`}>
            {accounts.settled
              ? "Tout est rentré. Chaque client a payé et chaque montant est rangé."
              : `Pas encore complet : ${new Intl.ListFormat("fr-FR").format(open) || "des montants sont à entrer"}.`}
          </p>
        </div>
        <button type="button" onClick={onExport} className="btn btn--primary">
          Exporter la comptabilité en PDF
        </button>
      </div>

      <div className={`mt-6 grid gap-10 ${accounts.settled ? "" : "lg:grid-cols-2"}`}>
        <div>
          <table className="w-full">
            <caption className="sr-only">Ce qui est rentré et ce qui reste à encaisser</caption>
            <tbody>
              {accounts.boxes.map(({ name, label, amount }) => (
                <Line key={name} label={label} amount={amount} />
              ))}
              {accounts.unsorted > 0 ? <Line label="Payé, mode à préciser" amount={accounts.unsorted} /> : null}
              <Line total label="Total encaissé" amount={accounts.received} />
              <Line label="Reste à encaisser" amount={accounts.due} />
              {accounts.overpaid > 0 ? <Line label="Payé en trop" amount={-accounts.overpaid} /> : null}
              <Line total label="Total attendu" amount={accounts.expected} />
            </tbody>
          </table>
          {accounts.noShows.length > 0 ? (
            <p className="mt-3 text-sm text-cream/60">
              Pas venus : {accounts.noShows.length} client{accounts.noShows.length > 1 ? "s" : ""}. Acomptes comptés
              dans les totaux : {euros(accounts.deposits)}. Reste annulé : {euros(accounts.cancelled)}.
            </p>
          ) : null}
        </div>

        {accounts.settled ? null : (
          <div>
            <h4 className="py-3 text-lg font-semibold text-cream">À vérifier</h4>
            <Check
              title="Reste à payer"
              help="Le client a payé ? Cochez comment, puis entrez tout ce qu'il a payé, acompte compris. Il n'est pas venu ? Cochez « Pas venu »."
              items={accounts.owing}
              amount={(r) => r.due}
            />
            <Check
              title="Mode de paiement pas coché"
              help="Le client a payé, mais on ne sait pas si c'est en cash, par link ou en indoor."
              items={accounts.noBox}
              amount={(r) => r.paid}
            />
            <Check
              title="Montant pas entré"
              help="Une case est cochée, mais il manque un montant ou il ne correspond plus au montant payé."
              items={accounts.noAmount}
              amount={(r) => r.paid}
            />
            <Check
              title="Payé plus que prévu"
              help="Vérifiez le montant entré. S'il est juste, cliquez sur Modifier puis enregistrez : il devient le prix."
              items={accounts.tooMuch}
              amount={overpaidBy}
            />
          </div>
        )}
      </div>
    </section>
  );
}
