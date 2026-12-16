import { BRAND } from '@/lib/constants';

type ComparisonRow = {
  criteria: string;
  payton: string;
  p2p: string;
  exchange: string;
};

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criteria: 'Bank payout speed',
    payton: 'Seconds after network confirmation via NIBSS instant transfer.',
    p2p: 'Depends on when a buyer transfers and you release escrow.',
    exchange: 'After your sell order fills and the withdrawal queue clears.',
  },
  {
    criteria: 'Who you trade with',
    payton: `Nobody. ${BRAND.name} settles directly to your bank account.`,
    p2p: 'An individual vendor you pick from a marketplace list.',
    exchange: 'Whoever takes the other side of an order book.',
  },
  {
    criteria: 'Frozen account risk',
    payton: 'Direct payouts from regulated Nigerian banking rails.',
    p2p: 'High. Third-party or flagged sender accounts can trigger freezes.',
    exchange: 'Low, though direct NGN bank rails are often unavailable.',
  },
  {
    criteria: 'Leftover balance (dust)',
    payton: 'Zero dust. Convert your exact balance to the final decimal.',
    p2p: 'Vendor minimums often leave small amounts stranded.',
    exchange: 'Minimum trade sizes leave unspendable fractions behind.',
  },
  {
    criteria: 'Pricing & fees',
    payton: 'Transparent rate locked and shown upfront before you confirm.',
    p2p: 'Spreads and markups set manually by each merchant.',
    exchange: 'Maker/taker trading fees plus fixed withdrawal charges.',
  },
];

export default function ComparisonTable() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="w-full bg-white text-zinc-950 py-24 md:py-28 border-t border-zinc-200/80"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-3">
            Why {BRAND.name}
          </p>
          <h2
            id="comparison-heading"
            className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 mb-3"
          >
            How {BRAND.name} compares.
          </h2>
          <p className="text-base md:text-lg text-zinc-600 leading-relaxed">
            No escrow chats, no refreshing your bank app waiting on a stranger, and no order books to navigate.
          </p>
        </div>

        {/* Open Editorial Table */}
        <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-zinc-200">
                <th
                  scope="col"
                  className="py-5 pr-6 text-xs font-semibold uppercase tracking-wider text-zinc-500 w-[22%]"
                >
                  What matters
                </th>
                <th
                  scope="col"
                  className="py-5 px-6 text-base font-bold text-[#0052FF] bg-[#F4F7FF] border-t-2 border-t-[#0052FF] rounded-t-xl w-[28%]"
                >
                  {BRAND.name}
                </th>
                <th
                  scope="col"
                  className="py-5 px-6 text-sm font-semibold text-zinc-700 w-[25%]"
                >
                  P2P Marketplaces
                </th>
                <th
                  scope="col"
                  className="py-5 pl-6 text-sm font-semibold text-zinc-700 w-[25%]"
                >
                  Exchanges
                </th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-zinc-200/80">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criteria} className="align-top">
                  <th
                    scope="row"
                    className="py-5 pr-6 font-semibold text-zinc-950"
                  >
                    {row.criteria}
                  </th>
                  <td className="py-5 px-6 font-medium text-zinc-950 bg-[#F4F7FF] leading-relaxed">
                    {row.payton}
                  </td>
                  <td className="py-5 px-6 text-zinc-600 leading-relaxed">
                    {row.p2p}
                  </td>
                  <td className="py-5 pl-6 text-zinc-600 leading-relaxed">
                    {row.exchange}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-zinc-500 max-w-2xl leading-relaxed">
          Fee structures and settlement speeds vary across third-party P2P platforms and exchanges. {BRAND.name} settles Naira payouts directly through licensed Nigerian banking partners.
        </p>
      </div>
    </section>
  );
}