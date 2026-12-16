'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants';

const CORE_FEATURES = [
  {
    number: '01',
    title: 'Instant Balance Updates',
    description:
      'No manual refreshing and no wondering where your deposit went. The moment the network confirms your transfer, your Payton balance reflects it automatically.',
  },
  {
    number: '02',
    title: 'Zero Balance Penalty',
    description:
      'Convert your exact balance down to the final decimal. Liquidate your full position without leaving unspendable fractions stuck in your wallet.',
  },
  {
    number: '03',
    title: 'Everyday Utility',
    description:
      'Pay for airtime, mobile data, cable TV, and electricity directly from your wallet—turning digital assets into everyday spending in seconds.',
  },
];

export default function BentoFeatures() {
  return (
    <section
      aria-labelledby="features-heading"
      className="w-full bg-white text-zinc-950 py-24 md:py-32 border-t border-zinc-200"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* --- Top Split: Editorial Copy + Real App Screen --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center pb-20 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF]">
              Instant Bank Settlement
            </p>

            <h2
              id="features-heading"
              className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.08] text-zinc-950"
            >
              From crypto to your bank account, without the P2P detours.
            </h2>

            <p className="text-lg text-zinc-600 leading-relaxed max-w-xl">
              Swap BTC, USDT, USDC, ETH, and SOL at transparent rates and withdraw straight to any licensed Nigerian bank. No waiting on third-party merchants, no hidden fees.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href={ROUTES.download}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#0052FF] hover:bg-[#0045D8] text-white text-sm font-semibold transition-colors"
              >
                Download Payton
              </Link>
              <Link
                href={ROUTES.about}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-[#0052FF] transition-colors"
              >
                How it works <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>

          {/* Clean, Uncluttered Product Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/16] rounded-[40px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.12)] ring-1 ring-zinc-900/10 bg-zinc-100">
              <Image
                src="/images/swap-mockup.jpg"
                alt="Payton instant BTC to NGN conversion screen"
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 300px, 320px"
              />
            </div>
          </motion.div>
        </div>

        {/* --- Bottom Row: Open 3-Column Feature Strip (Hairlines, No Boxes) --- */}
        <div className="border-t border-zinc-200 pt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {CORE_FEATURES.map((feature, index) => (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              className="space-y-3"
            >
              <span className="block font-mono text-xs font-semibold text-[#0052FF]">
                {feature.number}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-zinc-950">
                {feature.title}
              </h3>
              <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}









// 'use client';

// import { motion, type Variants } from 'framer-motion';
// import Image from 'next/image';

// const cardVariants: Variants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.5, ease: 'easeOut' },
//   },
// };

// const UTILITY_ITEMS = [
//   {
//     label: 'Airtime',
//     icon: (
//       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
//       </svg>
//     ),
//   },
//   {
//     label: 'Data',
//     icon: (
//       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
//       </svg>
//     ),
//   },
//   {
//     label: 'Cable TV',
//     icon: (
//       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//       </svg>
//     ),
//   },
//   {
//     label: 'Electricity',
//     icon: (
//       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M13 10V3L4 14h7v7l9-11h-7z" />
//       </svg>
//     ),
//   },
// ];

// const RECENT_EVENTS = [
//   { asset: 'USDT (TRC20)', amount: '+$500.00', time: 'Just now' },
//   { asset: 'BTC Deposit', amount: '+0.0124 BTC', time: '14s ago' },
// ];

// export default function BentoFeatures() {
//   return (
//     <section
//       aria-labelledby="features-heading"
//       className="w-full py-24 bg-[#09090B] text-white"
//     >
//       <div className="max-w-6xl mx-auto px-6">
//         {/* Section Header */}
//         <div className="max-w-2xl mb-14">
//           <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-3">
//             Built for Everyday Use
//           </p>
//           <h2
//             id="features-heading"
//             className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
//           >
//             Everything you need between{' '}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#0052FF]">
//               crypto and Naira.
//             </span>
//           </h2>
//           <p className="text-zinc-400 text-base leading-relaxed">
//             Designed to remove waiting, manual refreshes, and peer-to-peer friction from every transfer.
//           </p>
//         </div>

//         {/* Bento Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {/* --- Card 1: Instant Balance Sync --- */}
//           <motion.div
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, margin: '-80px' }}
//             className="md:col-span-2 bg-[#0E121B] border border-[#0052FF]/20 hover:border-[#0052FF]/45 rounded-[28px] p-8 md:p-10 relative overflow-hidden transition-colors flex flex-col justify-between gap-10"
//           >
//             <div className="absolute -right-24 -top-24 h-[320px] w-[320px] bg-[#0052FF]/20 blur-[100px] rounded-full pointer-events-none" />

//             <div className="relative z-10 max-w-lg">
//               <p className="text-xs font-medium text-[#38BDF8] mb-2">
//                 Automatic Credit
//               </p>
//               <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
//                 Instant Balance Updates
//               </h3>
//               <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
//                 No manual refreshing and no wondering where your deposit went. The moment the network confirms your transfer, your Payton balance updates automatically.
//               </p>
//             </div>

//             {/* Realistic Live Deposit Feed */}
//             <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
//               {RECENT_EVENTS.map((event) => (
//                 <div
//                   key={event.asset}
//                   className="flex items-center justify-between gap-4 rounded-2xl bg-[#09090B]/90 border border-zinc-800/90 px-4 py-3.5"
//                 >
//                   <div className="flex items-center gap-3 min-w-0">
//                     <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
//                     <div className="truncate">
//                       <p className="text-xs font-semibold text-white truncate">
//                         {event.asset}
//                       </p>
//                       <p className="text-[11px] text-zinc-500">{event.time}</p>
//                     </div>
//                   </div>
//                   <span className="font-mono text-xs font-semibold text-emerald-400 tabular-nums shrink-0">
//                     {event.amount}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           {/* --- Card 2: Zero Leftover Dust (Signature Payton Blue) --- */}
//           <motion.div
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, margin: '-80px' }}
//             className="md:col-span-1 bg-gradient-to-br from-[#0052FF] via-[#0046DD] to-[#0031A8] border border-[#38BDF8]/30 rounded-[28px] p-8 md:p-10 relative overflow-hidden shadow-[0_20px_50px_rgba(0,82,255,0.25)] flex flex-col justify-between gap-10"
//           >
//             <div className="absolute -top-16 -right-16 h-[220px] w-[220px] bg-[#38BDF8]/30 blur-[70px] rounded-full pointer-events-none" />

//             <div className="relative z-10">
//               <p className="text-xs font-medium text-blue-200 mb-2">
//                 Full-Precision Swaps
//               </p>
//               <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
//                 Zero Leftover Dust
//               </h3>
//               <p className="text-blue-100/85 text-sm leading-relaxed">
//                 Convert your exact balance down to the final decimal. Never leave unspendable fractions stuck in your wallet.
//               </p>
//             </div>

//             <div className="relative z-10 pt-4 border-t border-white/15">
//               <p className="text-[11px] uppercase tracking-wider text-blue-200/80 mb-1.5">
//                 Remaining after swap
//               </p>
//               <div className="text-4xl font-mono font-medium text-white tracking-tight tabular-nums">
//                 0.<span className="text-blue-200/60">00000000</span>
//               </div>
//             </div>
//           </motion.div>

//           {/* --- Card 3: Everyday Utility (Mirrors Real App) --- */}
//           <motion.div
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, margin: '-80px' }}
//             className="md:col-span-1 bg-[#0E121B] border border-[#0052FF]/20 hover:border-[#0052FF]/45 rounded-[28px] p-8 md:p-10 relative overflow-hidden transition-colors flex flex-col justify-between gap-8"
//           >
//             <div className="relative z-10">
//               <p className="text-xs font-medium text-[#38BDF8] mb-2">
//                 Local Bills
//               </p>
//               <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
//                 Everyday Utility
//               </h3>
//               <p className="text-zinc-400 text-sm leading-relaxed">
//                 Pay for airtime, mobile data, cable TV, and electricity directly from your wallet in seconds.
//               </p>
//             </div>

//             <div className="relative z-10 grid grid-cols-2 gap-2.5">
//               {UTILITY_ITEMS.map((item) => (
//                 <div
//                   key={item.label}
//                   className="flex items-center gap-2.5 rounded-xl bg-[#09090B]/90 border border-zinc-800/90 px-3.5 py-3 text-xs font-medium text-zinc-200"
//                 >
//                   <span className="text-[#38BDF8] shrink-0">{item.icon}</span>
//                   <span>{item.label}</span>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           {/* --- Card 4: Instant Bank Payouts (Clean Bottom-Anchored Mockup) --- */}
//           <motion.div
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, margin: '-80px' }}
//             className="md:col-span-2 bg-[#0E121B] border border-[#0052FF]/20 hover:border-[#0052FF]/45 rounded-[28px] px-8 pt-8 md:px-10 md:pt-10 pb-0 relative overflow-hidden transition-colors"
//           >
//             <div className="absolute right-0 top-0 bottom-0 w-2/3 bg-gradient-to-l from-[#0052FF]/15 to-transparent pointer-events-none" />

//             <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-10 items-start md:items-end justify-between h-full">
//               <div className="max-w-sm pb-2 md:pb-10">
//                 <p className="text-xs font-medium text-[#38BDF8] mb-2">
//                   Direct NIBSS Rails
//                 </p>
//                 <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
//                   Instant Bank Payouts
//                 </h3>
//                 <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6">
//                   Move from crypto to any Nigerian bank account in seconds with transparent rates and zero P2P counterparties.
//                 </p>
//                 <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
//                   <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//                   <span>Works with all licensed Nigerian banks</span>
//                 </div>
//               </div>

//               {/* Bottom-anchored Swap Screen Preview */}
//               <div className="relative w-full max-w-[235px] h-[270px] mx-auto md:mx-0 shrink-0 rounded-t-[28px] overflow-hidden border-t border-x border-[#0052FF]/40 shadow-[0_-10px_40px_rgba(0,82,255,0.2)] bg-zinc-950">
//                 <Image
//                   src="/images/swap-mockup.jpg"
//                   alt="Payton instant BTC to NGN conversion preview"
//                   fill
//                   className="object-cover object-top"
//                   sizes="235px"
//                 />
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }