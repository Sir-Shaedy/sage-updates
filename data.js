window.SAGE_UPDATES_DATA = {
  wireCategories: ["PQC Updates", "Bug Bounty Updates", "Research", "X Updates"],

  // Wire post priority: "critical" | "important" | "standard"


  // Sector taxonomy used by CertiK-style monthly reports.
  sectors: ["CEX", "DeFi", "Mainnet", "Bridge", "Wallet"],

  // Curated 2027 hacks. Add one object per incident. Copy from SlowMist, CertiK,
  // Rekt, or a project postmortem, then rewrite in plain English.
  // Required: date (YYYY-MM-DD), project, chain, amount, cause, sector.
  // sector: "CEX" | "DeFi" | "Mainnet" | "Bridge" | "Wallet"
  // chain: "Ethereum" or ["Ethereum", "Arbitrum"]
  // audited: "yes" | "no" | "partial" | "unknown"
  hacks: [
    {
      date: "2027-01-02",
      project: "Alby Hub",
      chain: "Bitcoin / Lightning",
      amount: 150000,
      sector: "Wallet",
      cause: "Under investigation",
      technique: "Funds consolidated through 452 transactions into one Bitcoin collection address; suspected wallet or hub compromise",
      audited: "unknown",
      auditor: "",
      report: "",
      source: "SunshineOC7 alert / Alby official X update",
      sourceUrl: "https://x.com/getAlby",
      notes: "Early and still developing. On 2 January 2027, an X alert from @sunshineoc7 said a suspected attack on Alby Hub had affected about 714 wallets, with funds consolidated through 452 transactions into a Bitcoin collection address. The post estimated 3.24 BTC stolen, about $150,000, and said the attack was still ongoing 10 minutes before publication. Alby (@getAlby) posted an update saying the whole team was investigating the extent and exactly what was affected, that some Alby Cloud users were affected and funds had been drained, and that affected users would be contacted directly. Alby asked Alby Cloud users to contact support@getalby.com, warned never to share a seed phrase or password, and recommended that self-hosted Alby Hub users with a connected Alby account shut down their Hub for now. Suspected collection address: bc1pgvga44ggra5ltqsjlddzq0mrqd4mfus9j9zcj2qtj5c95pvrya3ssx9z6a. Until Alby confirms the scope and recovery steps, do not deposit additional funds into an affected Alby Hub node, move remaining channel balances and on-chain funds to a new isolated wallet, and ignore unsolicited recovery or refund messages. Details may change as the investigation develops."
    },
    {
      date: "2027-01-01",
      project: "Relay Protocol",
      chain: "EVM chains",
      amount: 10900000,
      sector: "Bridge",
      cause: "Under investigation",
      technique: "Funds swept from depository contracts and solver wallets; root cause unconfirmed",
      audited: "unknown",
      auditor: "",
      report: "https://x.com/RelayProtocol/status/2138923329113243961",
      source: "ZachXBT alert / Relay status page and official X update",
      sourceUrl: "https://status.relay.link/",
      notes: "Early and still developing. ZachXBT issued a community alert around 07:00-08:00 UTC on 1 January 2027 that Relay Protocol may have been exploited for about $10.9 million across EVM-compatible chains. Reports describe funds swept from Relay depository contracts and solver wallets into two addresses between roughly 06:42 and 08:35 UTC. Relay's status page says the service is paused across all supported chains while the team investigates; new swaps and bridges are unavailable. In an X update on 1 January 2027, Relay said services remain paused across all supported chains, additional precautionary measures are in place, there is no confirmed timeline for restoration, and 'No user funds are at risk.' That claim has not been independently verified. It is not yet confirmed whether the loss was primarily protocol liquidity or user funds, or what the root cause was (key compromise, smart contract issue, or another vector). Suspected addresses: 0x04dEa25b8661F1e88b769CF75BD3d33e776D811D and 0xF12f96d0F31614b8Da5853D8Ab8Bf80B2B8d6436. Estimates and details may change as the investigation develops. Until official updates are posted, avoid interacting with the protocol, review and revoke unnecessary token approvals, and ignore unsolicited claim or refund messages."
    },
    {
      date: "2027-01-01",
      project: "DDC Hub",
      chain: "BSC",
      amount: 25176,
      sector: "DeFi",
      cause: "AMM invariant manipulation",
      technique: "50 buy/sell cycles in one constructor call; token clawback and burn before pair.sync()",
      audited: "unknown",
      auditor: "",
      report: "",
      source: "ExVul (@exvulsec) on-chain alert",
      sourceUrl: "https://x.com/exvulsec",
      notes: "Early alert from Web3 security firm ExVul, posted around 17:20 UTC on 1 January 2027. A USDT/DDC PancakeSwap pool on BSC was drained. The attacker used flash funding and executed 50 buy/sell cycles inside one constructor call, leaving the pool with roughly 3.83 USDT and 25.54 DDC. According to ExVul, the flaw is in DdcHub.sell: 97% of the seller's DDC is sent to the pair and swapped for USDT, then DDC.takeFromPair claws back 40% of that input to the hub and burns 20% before pair.sync(). PancakePair checks the constant-product invariant K during the swap, before that removal, so each cycle lowers K outside the check and breaks conservation. Repeating the cycle drained the pool. Reported attacker proceeds were about 24,075.92 USDT; reported pair losses were about 25,176 USDT plus 165.15 million DDC. Attacker: 0x419fbb43bb9ab3dc267122293e7ac5f3a4a7b958. Victim pair: 0x39f02514c8804f351272fde05cc9e148a7f507b0. Vulnerable DdcHub: 0x563726b55e3f46552affd96d137531efb89a1b21. Token clawback contract: 0xafbfd1b9141f5d3f094333c28a3fad772c036719. Early report; verify directly on a BSC explorer or via the referenced attack transaction once available."
    }
  ],

  ticker: [
    { text: "Suspected Alby Hub attack drains about 3.24 BTC across 714 wallets", url: "#/hacks" },
    { text: "FadePad claimed a SlowMist audit was in progress. SlowMist says it never happened", url: "#/wire/fadepad-false-slowmist-audit-claim" },
    { text: "Grok 5 said 'available to Ultra'. Paying Ultra users are still waiting", url: "#/wire/grok-5-beta-ultra-waitlist" },
    { text: "PQZ brings post-quantum confidential tokens to the EVM, with measured size and gas costs", url: "#/wire/pqz-post-quantum-confidential-tokens" },
    { text: "DDC/USDT PancakeSwap pool drained on BSC after 50-cycle invariant exploit", url: "#/hacks" },
    { text: "He bought USDT on Bybit P2P. Months later, Nigerian police held him for 24 hours", url: "#/wire/nigeria-p2p-usdt-arrest" },
    { text: "A $1M Binance freeze looked like abuse until on-chain sleuths traced the USDT", url: "#/wire/binance-1m-usdt-freeze-onchain-trace" },
    { text: "Relay's day-one exploit spawned airdrop memes and skepticism over 'no user funds at risk'", url: "#/wire/relay-day-one-exploit-memes" },
    { text: "Taelin says Anthropic kept $100k after refusing his research prompts", url: "#/wire/taelin-anthropic-100k-refund-dispute" },
    { text: "Grego AI's 2026 wrapped: $4.1M in bounties and $726M in claimed value protected", url: "#/wire/grego-ai-2026-wrapped" },
    { text: "Anthropic's engineering lead apologizes for privacy mistakes as users push back", url: "#/wire/anthropic-privacy-apology-rahul-patil" },
    { text: "How one security engineer secures a Web3 protocol in 2027: audits are the start, not the end", url: "#/wire/arsen-web3-security-system-2027" },
    { text: "Bitcoin PQ BIPs are out; debate splits over P-521 stopgap vs going straight to hash", url: "#/wire/bitcoin-pq-bips-p521-debate" },
    { text: "One tweet mapped the uncensored open-model race at the end of 2026", url: "#/wire/uncensored-llm-open-model-scene" },
    { text: "Relay Protocol paused after suspected ~$10.9M exploit; funds swept on EVM chains", url: "#/hacks" },
    { text: "Ethereum Research: what stays immutable if AI keeps breaking code? (29 Dec 2026)", url: "#/wire/pqai-smart-contracts-immutability" },
    { text: "SEAL 911 handled ~2,950 tickets in 2026; AI attack frameworks surged in Q4", url: "#/wire/seal-911-2026-report" },
    { text: "Why Lean 4 is becoming a core Web3 security skill in 2027", url: "#/wire/lean-4-web3-security-proof-layer" },
    { text: "Ethereum is retiring 0x00 validators; convert before Heze and Izar", url: "#/wire/ethereum-0x00-validator-retirement" },
    { text: "US government urges faster post-quantum migration (30 Dec 2026)", url: "#/wire/gov-pqc-migration-statement" },
    { text: "Bittensor whitehat report: production patched, no bounty, no credit", url: "#/wire/bittensor-whitehat-disclosure" },
    { text: "Immunefi founder's 2027 predictions: more hacks, more AI, no quantum break yet", url: "#/wire/mitchell-2027-predictions" },
    { text: "Vercel: hybrid post-quantum TLS already on by default for customers", url: "#/wire/vercel-pqc-response" },
    { text: "Chinese banks bring back manual checks after AI-assisted payment fraud", url: "#/wire/china-banks-ai-payment-attacks" },
    { text: "Microsoft launches a cheaper security AI model: MAI Cyber 2 Flash", url: "#/wire/microsoft-mai-cyber-flash" },
    { text: "Anthropic sued over hidden Claude Desktop scanner called Umber Finch", url: "#/wire/anthropic-umber-finch-scanner" },
    { text: "The 2027 hacks ledger is live and curated by hand", url: "#/hacks" },
    { text: "Four ways to give Ethereum post-quantum accounts, in plain English", url: "#/wire/pqc-accounts-hegota" },
    { text: "Why post-quantum data availability needed a tighter proof", url: "#/wire/pqc-das-tighter-proof" },
    { text: "FOCIL after quantum: the problem is the size of the envelopes", url: "#/wire/pqc-focil-transition" },
    { text: "NIST's post-quantum standards without the jargon", url: "#/wire/pqc-nist-standards" }
  ],

  wire: [
    {
      id: "pqc-accounts-hegota",
      priority: "important",
      date: "2027-01-01",
      published: "2026-11-27",
      category: "Research",
      title: "New locks, same address: how Ethereum plans to go post-quantum",
      summary: "Ethereum wants users to switch to post-quantum locks without moving to a new address. Four prototypes show how to carry the new, much bigger signatures, and why the simple version should ship first.",
      sources: [
        { label: "Ethereum Research · Ivan Litteri", url: "https://ethresear.ch/t/paths-to-post-quantum-execution-in-hegota-an-experimental-comparison/26304" }
      ],
      related: ["pqz-post-quantum-confidential-tokens"],
      body: `
<p>Think of your Ethereum account as a house. The address is the house number. The private key is the front door key. A big enough quantum computer could one day copy that key, so Ethereum needs a new kind of lock.</p>
<p>Normally changing a lock means moving to a new house with a new address. The next upgrade after Glamsterdam, called <strong>Hegotá</strong>, is meant to let you change the lock while keeping the same house number. Your address, your code, and your stored data stay the same. Only the rule that says "this is really the owner" changes.</p>

<h2>The new lock is much bigger</h2>
<p>The candidate new lock is called <strong><a href="https://en.wikipedia.org/wiki/SPHINCS%2B" target="_blank" rel="noopener">leanSPHINCS</a></strong>. It is a post-quantum signature scheme. A signature is like a tamper-proof wax seal that proves you approved a message. The problem is size: an old signature is tiny, while one <a href="https://en.wikipedia.org/wiki/SPHINCS%2B" target="_blank" rel="noopener">leanSPHINCS</a> seal is about <strong>7,740 bytes</strong>, roughly forty times bigger. One seal fits in a transaction. Thousands of them make blocks and network messages much heavier.</p>

<h2>Helpers that let your house change its lock</h2>
<p>Three proposals make the move possible. <strong><a href="https://eips.ethereum.org/EIPS/eip-8298" target="_blank" rel="noopener">EIP-8298 (SETCODEFROM)</a></strong> lets a house swap its door-check code while keeping the same address. <strong><a href="https://eips.ethereum.org/EIPS/eip-8151" target="_blank" rel="noopener">EIP-8151</a></strong> turns off the old key check after the swap, so the old key cannot keep spending. <strong><a href="https://eips.ethereum.org/EIPS/eip-8141" target="_blank" rel="noopener">EIP-8141 frame transactions</a></strong> let an account decide how it wants to check approval.</p>

<h2>Two ways to prove you approved something</h2>
<p>A <strong>claim</strong> is a note that says "this key approved this message." A <strong>witness</strong> is the evidence that makes the note true.</p>
<ul>
  <li>In <strong>M1</strong>, every transaction carries its own wax seal. This is the simple version and the minimum useful deliverable for Hegotá.</li>
  <li>In <strong>M2</strong>, a block builder collects many notes and gets one notarized master receipt that covers them all. The individual seals still travel around the waiting room, but the block only carries the master receipt.</li>
</ul>

<h2>Four ways to attach the evidence</h2>
<ul>
  <li><strong>A1 (EIP-8504):</strong> add a separate envelope called a PROOF frame that points to the evidence. The normal signature list stays as it is.</li>
  <li><strong>A2 (inline PROOF frames):</strong> write the signature directly inside the transaction's PROOF frame. This needed the least new code to start and needed no consensus-layer change in M1.</li>
  <li><strong>A3 (extended signature list):</strong> add a new row to the existing signature list and keep the evidence in a separate place.</li>
  <li><strong>A4 (declarative claims):</strong> put a versioned claims list and a witness box in the transaction body. This needed the smallest change when moving from M1 to M2 and did not change the payload shape twice.</li>
</ul>

<h2>What the tests showed, without the spreadsheet</h2>
<ul>
  <li><strong>M1 is big but usable.</strong> A block could fit roughly 270 to 385 transfers when every transfer carries its own seal. One design stopped at 270 because of a 2 MiB evidence limit while most of the gas budget was still unused.</li>
  <li><strong>M2 fits thousands.</strong> With one master receipt per block, some designs fit around 3,000 to 3,600 transfers. One design stayed at 385 because its pricing rule kept charging for the original seals even after they were removed.</li>
  <li><strong>Making the master receipt is slow.</strong> The prover handled about 400 signatures per second. A one-second budget covers about 400 signatures. This is why M1 should ship first and aggregation should stay optional.</li>
  <li><strong>Keep the receipt number stable.</strong> In the A2 prototype, removing the inline signature changed the transaction's hash. A stripped transaction could not go back into the waiting room after a chain reorganization. The other three designs kept the same hash from M1 to M2, which is much safer for trackers and wallets.</li>
  <li><strong>Moving house worked in all four.</strong> Every design kept the same account code and storage, rejected the old ECDSA key and a wrong post-quantum key, and accepted the new key.</li>
</ul>

<h2>What happens next</h2>
<p>Ship native post-quantum accounts in Hegotá first. The four designs all let you change your lock once and keep your house. The remaining choice is mostly about which design is easiest to build now and cleanest for the later steps. The hardest shared jobs are bounding how long the builder's master receipt takes, pricing big evidence fairly, and keeping aggregation optional so small builders are not locked out.</p>
`
    },
    {
      id: "pqc-focil-transition",
      priority: "standard",
      date: "2027-01-01",
      published: "2026-11-25",
      category: "Research",
      title: "Quantum signatures are huge. Can FOCIL's 16-neighbor watch list keep up?",
      summary: "Ethereum's anti-censorship inclusion lists keep working after the quantum upgrade. The trouble is size: post-quantum seals and master receipts are huge, and the network has only a few seconds to pass the lists around.",
      sources: [
        { label: "Ethereum Research · Jihoon Song", url: "https://ethresear.ch/t/focil-and-ethereums-pq-transition/26292" }
      ],
      body: `
<p>Imagine a street where packages are left at a shared front door in a public waiting room. To stop one delivery driver from ignoring certain packages, 16 watchful neighbors each write a shopping list of the packages they can see. The driver must pick up those packages. If the driver ignores a list, the neighbors can reject the delivery and ask for another one. That is <strong><a href="https://eips.ethereum.org/EIPS/eip-7805" target="_blank" rel="noopener">FOCIL</a></strong>, Ethereum's inclusion list idea.</p>
<p>The research asks one simple question: does this watch list still work after Ethereum switches to post-quantum locks? The short answer is yes, with one practical catch. The catch is the size of the paper.</p>

<h2>Why quantum makes the lists heavy</h2>
<p><a href="https://csrc.nist.gov/projects/post-quantum-cryptography" target="_blank" rel="noopener">Post-quantum signatures</a> are like giant wax seals. An old signature is small. A new one can be thousands of bytes. Each list has a limit of 8 KiB for transactions, so one list can hold only about one transaction with a large seal. Later, the driver can replace many seals with one notarized master receipt, but that receipt itself is hundreds of kilobytes and takes real computing time to make.</p>

<h2>The numbers, as everyday traffic</h2>
<p>All 16 lists must reach other nodes before a deadline nine seconds into each slot. In practice the neighbors send them two or three seconds before the deadline.</p>
<ul>
  <li><strong>Old-style <a href="https://en.wikipedia.org/wiki/BLS_digital_signature" target="_blank" rel="noopener">BLS</a> seals:</strong> 16 lists need about 0.54 Mbit/s over a two-second window. That is light traffic, about the same as normal validator vote bundles.</li>
  <li><strong>Raw <a href="https://en.wikipedia.org/wiki/XMSS" target="_blank" rel="noopener">leanXMSS</a> seals:</strong> 16 lists need about 0.68 Mbit/s over two seconds. Still light, below the 0.84 Mbit/s of current vote bundles on one fork.</li>
  <li><strong>Master receipts:</strong> 16 lists need about 21.44 Mbit/s over two seconds, or 14.29 Mbit/s even with a full three seconds. That is like streaming several high-definition videos at once. It is far beyond the other traffic and hard to fit in the window.</li>
</ul>
<p>For comparison, receiving a full block payload with a high gas limit needs around 1.5 Mbit/s. Raw seals fit near that level. Master-receipt lists do not.</p>
<p>There is another load coming: post-quantum validator votes and their bundles may need much more bandwidth than today's votes. That problem is still being researched and may be hard to solve even without the watch lists.</p>

<h2>Ideas for making master-receipt lists fit</h2>
<ul>
  <li><strong>Give the lists one extra slot.</strong> Instead of a few seconds, the lists get about 12 extra seconds. Traffic falls to roughly 2.86 to 3.30 Mbit/s. The cost is delay: some packages may be stale, and the inclusion promise arrives one slot later.</li>
  <li><strong>Use 8 neighbors instead of 16.</strong> That halves the traffic. Fewer watchful neighbors means a weaker anti-censorship promise, but weaker is still better than none.</li>
  <li><strong>Change how consensus is split.</strong> A proposed design called <a href="https://ethresear.ch/t/focil-and-ethereums-pq-transition/26292" target="_blank" rel="noopener">decoupled consensus</a> separates the "is the data here?" chain from the finality system. That could spread traffic over time.</li>
  <li><strong>Shrink fights.</strong> If neighbors publish conflicting lists, traffic can double. A small proof showing the two conflicting signed headers could replace both lists and save bandwidth.</li>
</ul>

<h2>Building and checking a block</h2>
<p>With raw seals, the block builder simply checks each transaction's seal as it does today. Checking a post-quantum seal is slower than checking an old one, but still fast, and only a few fit per list.</p>
<p>With master receipts, the builder checks one receipt per list, at most 16, which can be done in parallel. If a receipt is bad, the builder ignores only the transactions that depend on it and still processes the rest. Building the block's own master receipt takes about two or three seconds, which still needs benchmarks.</p>

<h2>Who makes sure the lists are respected?</h2>
<p>In today's proof-of-stake Ethereum, fork choice can reject a block that ignored a valid list. Under the newer post-quantum consensus design that rule is still being written. One idea is to let the committee of the "available chain" enforce the lists. Including FOCIL in that design discussion early could make the final system cleaner.</p>

<h2>The takeaway</h2>
<p>Inclusion lists can already carry post-quantum transactions while old and new locks coexist. Lists with raw leanXMSS seals look workable. Lists with master receipts need more time or fewer neighbors. Either way, the change is an add-on, not a rebuild.</p>
`
    },
    {
      id: "pqc-das-tighter-proof",
      priority: "important",
      date: "2027-01-01",
      published: "2026-11-24",
      category: "PQC Updates",
      title: "Can a quantum attacker sneak past Ethereum's data checks? A tighter proof says no",
      summary: "A post-quantum version of Ethereum's data availability check got a much stronger security proof. One extra receipt removes a big weakness. Lean checked the math, and the cost is slower proving.",
      sources: [
        { label: "Ethereum Research · Benedikt Wagner", url: "https://ethresear.ch/t/post-quantum-das-with-improved-provable-security/26285" },
        { label: "Earlier Lean proof for PQ-DAS", url: "https://ethresear.ch/t/formally-verified-security-for-pq-das-leanda/25746" },
        { label: "Lean code", url: "https://github.com/b-wagn/fv-pq-da/tree/tighterscheme" }
      ],
      related: ["pqz-post-quantum-confidential-tokens"],
      body: `
<p>Imagine a library promises it has stored a full backup of every book. You do not want to walk every shelf. Instead, you pull a few random pages from the catalogue and ask the librarian to show them. If the librarian can produce every page you ask for, you become confident the full backup exists. That is <strong>data availability sampling</strong>.</p>
<p>Ethereum uses this idea so validators can check that rollup data was published without downloading all of it. The current cryptography would not survive a quantum computer, so researchers are building a post-quantum version called <strong>PQ-DAS</strong>. This update fixes a weakness in its security proof.</p>

<h2>The pieces, in library terms</h2>
<ul>
  <li><strong>Erasure code:</strong> a clever way to write the books with extra copies of puzzle pieces, so a few missing pieces can still be rebuilt.</li>
  <li><strong>Codeword:</strong> one complete, valid shelf of those puzzle pieces. A random pile of pages is not a valid shelf.</li>
  <li><strong>Vector commitment:</strong> a short fingerprint of every page on the shelf. Later you can open a single page and prove it matches the fingerprint.</li>
  <li><strong>SNARK:</strong> a short receipt that proves a hidden fact is true without showing all the pages.</li>
  <li><strong>Code-binding:</strong> the property we want. A dishonest librarian must not be able to show pages that fail to match any valid shelf.</li>
</ul>

<h2>How the earlier design worked</h2>
<p>The librarian makes a fingerprint of the shelf and gets a random quiz from a hash of that fingerprint. The quiz is a cheap check: it looks at a few spots and asks "does this look like a valid shelf?" A <a href="https://en.wikipedia.org/wiki/Non-interactive_zero-knowledge_proof" target="_blank" rel="noopener">SNARK receipt</a> proves the shelf passes the quiz, without proving it is an exact valid shelf.</p>
<p>That shortcut caused trouble. A cheating librarian sees the quiz before writing its fake shelf. It can craft a shelf that passes the quiz by luck. In security proofs, the only way around this was to replay the attack with a fresh quiz, hoping to catch two different fake shelves. Replaying costs luck twice, and the probability of that is roughly the attacker's chance squared. That creates a square-root penalty in the proof.</p>

<h2>Why the penalty matters</h2>
<p>The old proof said attackers need many hash guesses to win, but the square-root penalty made the guarantee fade much sooner than it should. With a 128-bit lock, the proof stopped saying anything useful near 85 bits of attacker work. Think of a 128-bit lock that the proof can only defend as if it were an 85-bit lock. That is a big drop.</p>

<h2>The fix: ask for a receipt before the quiz</h2>
<p>The repair is easy to say. Ask the librarian to hand over a small receipt that says "I know a shelf that matches this fingerprint" before the random quiz is chosen. Then feed that receipt into the hash that picks the quiz.</p>
<p>Now the fake shelf has to be fixed before the quiz exists. The quiz's false-positive chance applies honestly. If the final shelf differs from the preliminary one, the librarian has opened one fingerprint to two different shelves, which breaks the commitment. If they match, the shelf really was fixed early, so the small false-positive chance is enough. No replay is needed, so the square-root penalty disappears.</p>

<h2>The new proof in plain words</h2>
<p>Instead of adding a square-root penalty on top of the error terms, the new bound is a short list of small error terms plus one honest chance multiplied by the number of guesses. That chance can be made tiny, and the number of guesses only appears linearly. With 128-bit building blocks, the proven security gets close to 128 bits.</p>

<h2>What Lean checked</h2>
<p>The argument is written in Lean, a proof assistant that checks every logical step with a small trusted kernel. The Lean code proves that the scheme is complete, that <a href="https://en.wikipedia.org/wiki/Commitment_scheme" target="_blank" rel="noopener">position-binding</a> holds, and that breaking code-binding would break position-binding.</p>
<p>There are limits. The proof uses an idealized hash model, treats the commitment, <a href="https://en.wikipedia.org/wiki/Erasure_code" target="_blank" rel="noopener">erasure code</a>, SNARKs, and checker as abstract boxes, and does not model the quantum version of the hash or the full compiled protocol. It checks the reasoning, not the implementation or the real cryptographic primitives.</p>

<h2>The trade-off</h2>
<p>Stronger proof, slower prover: the new scheme computes two <a href="https://en.wikipedia.org/wiki/Non-interactive_zero-knowledge_proof" target="_blank" rel="noopener">SNARK receipt</a>s instead of one. A simpler scheme with one exact shelf-membership proof also avoids the square-root penalty, but is even slower. Whether to adopt this depends on how much the extra receipt costs in practice.</p>
`
    },
    {
      id: "pqc-nist-standards",
      priority: "standard",
      date: "2027-01-01",
      published: "2024-08-13",
      category: "PQC Updates",
      title: "NIST's post-quantum standards, minus the math headache",
      summary: "NIST has three finalized post-quantum standards. One is for sharing a secret, and two are for signatures. Here is what each one does and why blockchains mostly study hash-based signatures.",
      sources: [
        { label: "NIST PQC project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }
      ],
      body: `
<p>Today's online security mostly rests on math problems that a big enough quantum computer could solve. NIST, the US standards body, ran a long competition to pick replacements. In August 2024 it finalized the first three standards. Think of them as the official new locks.</p>

<h2>What the three standards do</h2>
<ul>
  <li><strong><a href="https://csrc.nist.gov/pubs/fips/203/final" target="_blank" rel="noopener">ML-KEM</a></strong> is for sharing a secret. Imagine two people want to agree on a secret key over a public street. They each carry half of a puzzle; only both halves together make the key. <a href="https://csrc.nist.gov/pubs/fips/203/final" target="_blank" rel="noopener">ML-KEM</a> is the official new way to do that, using hard lattice math.</li>
  <li><strong><a href="https://csrc.nist.gov/pubs/fips/204/final" target="_blank" rel="noopener">ML-DSA</a></strong> is for signatures. A signature is like a tamper-proof seal that proves you approved a message. <a href="https://csrc.nist.gov/pubs/fips/204/final" target="_blank" rel="noopener">ML-DSA</a> is the general-purpose new seal, also based on lattice math.</li>
  <li><strong><a href="https://csrc.nist.gov/pubs/fips/205/final" target="_blank" rel="noopener">SLH-DSA</a></strong> is a second signature standard built only from hash functions. A hash is a one-way blender for data: easy to scramble, very hard to reverse. <a href="https://csrc.nist.gov/pubs/fips/205/final" target="_blank" rel="noopener">SLH-DSA</a> is related to the <a href="https://en.wikipedia.org/wiki/SPHINCS%2B" target="_blank" rel="noopener">SPHINCS+</a> family.</li>
</ul>

<h2>Why blockchains care about the hash-based one</h2>
<p>Blockchains verify signatures on thousands of machines for years. They like rules that are simple and have been studied for a long time. Hash functions are simple and widely trusted, so Ethereum research focuses on <a href="https://en.wikipedia.org/wiki/Hash-based_cryptography" target="_blank" rel="noopener">hash-based signatures</a> such as <a href="https://en.wikipedia.org/wiki/SPHINCS%2B" target="_blank" rel="noopener">leanSPHINCS</a> and leanXMSS. Lattice schemes like <a href="https://csrc.nist.gov/pubs/fips/204/final" target="_blank" rel="noopener">ML-DSA</a> are faster and smaller, but hash-based schemes rely on fewer types of assumptions.</p>

<h2>The bill for being post-quantum</h2>
<p>New seals are bigger. One <a href="https://en.wikipedia.org/wiki/SPHINCS%2B" target="_blank" rel="noopener">leanSPHINCS</a> seal is about 7,740 bytes, and even the standardized seals are much larger than today's ECDSA or BLS signatures. Bigger seals mean heavier transactions, more network traffic, and more work to check them. Most of the Ethereum updates on this site are about handling that cost without breaking security or censorship resistance.</p>

<h2>Standards are not a finished product</h2>
<p>Choosing a standard does not make a system safe by itself. A blockchain still has to pick parameters, fit the scheme into its rules, check the code for side channels, and test real performance. And any proof about a protocol usually treats the signature scheme as a black box that is assumed to work as advertised. Keep that assumption in mind when reading security claims.</p>
`
    },
    {
      id: "web3-pqc-roundup",
      priority: "standard",
      date: "2027-01-01",
      published: "2027-01-01",
      category: "X Updates",
      title: "Ethereum's quantum to-do list, in plain English",
      summary: "Missed the late 2026 post-quantum threads? Here is the plain-English recap: change your account lock without moving house, make data checks stronger, watch the size of watch lists, and meet the official new locks.",
      sources: [
        { label: "Ethereum Research · Ivan Litteri", url: "https://ethresear.ch/t/paths-to-post-quantum-execution-in-hegota-an-experimental-comparison/26304" },
        { label: "Ethereum Research · Jihoon Song", url: "https://ethresear.ch/t/focil-and-ethereums-pq-transition/26292" },
        { label: "Ethereum Research · Benedikt Wagner", url: "https://ethresear.ch/t/post-quantum-das-with-improved-provable-security/26285" }
      ],
      body: `
<p>Ethereum's post-quantum work had a busy late 2026. If you saw scattered threads and want the moving parts without the math, start here.</p>

<h2>Upgrade your account lock, keep your address</h2>
<p>Your Ethereum account is like a house: the address is the house number and your private key is the lock. Hegotá, the upgrade after Glamsterdam, can let you swap the lock without moving house. Three helpers make it work: one lets the house change its own door code, one turns off the old key after the swap, and one lets the account decide how to check approval.</p>
<p>The new post-quantum seal is about 7,740 bytes, roughly forty times bigger than today's signature. <a href="#/wire/pqc-accounts-hegota">Four transaction designs</a> were tested. The conclusion: ship the simple version first, where every transaction carries its own seal. Fitting thousands of transfers by replacing many seals with one master receipt works, but stamping that master receipt takes time. About 400 seals per second means a one-second budget covers around 400 signatures.</p>
<p>One more lesson: keep the transaction's fingerprint stable. If removing a seal changes the transaction's ID, wallets and block explorers get confused after chain reorganizations. Three of the four designs kept the ID stable.</p>

<h2>Make data availability proofs stronger</h2>
<p>Validators do not download all rollup data. They sample random pieces, like pulling a few random pages from a library backup. The <a href="#/wire/pqc-das-tighter-proof">post-quantum version of this scheme</a> had a security proof that faded too soon, at around 85 bits of attacker work instead of 128. A small change asks the prover for an extra receipt before the random quiz is chosen. That removes the fading, and the math was checked in Lean. The cost is one extra proof for the prover.</p>

<h2>Watch lists get heavy</h2>
<p><a href="#/wire/pqc-focil-transition">To stop censorship</a>, 16 validator "neighbors" publish lists of transactions they see, and builders must include them or risk having their block rejected. Post-quantum seals are large. Lists with raw leanXMSS seals use about 0.68 Mbit/s, which is close to today's validator vote traffic. Lists carrying a single master receipt use about 21 Mbit/s, far too heavy for the short window. Giving the lists one extra time slot or using 8 neighbors instead of 16 could help.</p>

<h2>Meet the official new locks</h2>
<p><a href="#/wire/pqc-nist-standards">NIST finalized three post-quantum standards</a>: <a href="https://csrc.nist.gov/pubs/fips/203/final" target="_blank" rel="noopener">ML-KEM</a> for sharing secrets, <a href="https://csrc.nist.gov/pubs/fips/204/final" target="_blank" rel="noopener">ML-DSA</a> for signatures, and <a href="https://csrc.nist.gov/pubs/fips/205/final" target="_blank" rel="noopener">SLH-DSA</a> for <a href="https://en.wikipedia.org/wiki/Hash-based_cryptography" target="_blank" rel="noopener">hash-based signatures</a>. Ethereum research mostly studies <a href="https://en.wikipedia.org/wiki/Hash-based_cryptography" target="_blank" rel="noopener">hash-based signatures</a> because they rely on simple, well-understood assumptions. All new seals are much bigger than old ones, which is the cost of being ready for quantum computers.</p>

<h2>What to watch</h2>
<ul>
  <li>Whether Hegotá includes individual post-quantum signatures first.</li>
  <li>Real timing tests for making the master receipt and building a block.</li>
  <li>Whether aggregation stays optional for smaller builders.</li>
  <li>Bandwidth for post-quantum validator votes, which may be the biggest hurdle of all.</li>
</ul>
`
    },
    {
      id: "gov-pqc-migration-statement",
      priority: "critical",
      date: "2027-01-01",
      published: "2026-12-30",
      category: "PQC Updates",
      title: "The US government just told industry to hurry up on post-quantum",
      summary: "A December 30 joint statement from five US agencies says recent math advances raise the risk for several common kinds of public-key cryptography and lists what to replace first. Here is what it means in plain English.",
      sources: [
        { label: "Joint statement: ODNI, ONCD, NSA, CISA, NIST (30 Dec 2026)", url: "" }
      ],
      body: `
<p>On December 30, 2026, five US government bodies released a short follow-up statement on post-quantum cryptography: the Office of the Director of National Intelligence (ODNI), the Office of the National Cyber Director (ONCD), the National Security Agency (NSA), the Cybersecurity and Infrastructure Security Agency (CISA), and the National Institute of Standards and Technology (NIST). It follows an earlier joint statement from December 2, 2026.</p>
<p>The message is simple: move away from vulnerable public-key cryptography faster, and start with the most exposed pieces.</p>

<h2>The padlock analogy</h2>
<p>Nearly all secure traffic today uses <strong>public-key cryptography</strong>. Think of it as two kinds of padlocks: one kind lets two strangers agree on a secret key without meeting in person, and another kind acts as a tamper-proof signature proving who sent a message. These locks are built on math problems that ordinary computers cannot solve quickly.</p>
<p>A powerful quantum computer could solve some of those problems, which would open the locks. <strong>Post-quantum cryptography (PQC)</strong> means new locks designed to resist that. The agencies say recent mathematical discoveries by US frontier SI labs have revealed new risks to some traditional public-key cryptography. The statement does not name the labs or the discoveries, and it does not say a quantum computer is already breaking locks today. It says the risk assessment has changed and the move should be treated with more urgency.</p>

<h2>What the government is asking for</h2>
<ul>
  <li>Accelerate migration of sensitive systems to <a href="#/wire/pqc-nist-standards">NIST's PQC standards</a>.</li>
  <li>Where an interim step is needed, move to algorithms still approved in NIST's revised guidelines.</li>
  <li>National security systems should move to CNSA 2.0, or stay on CNSA 1.0 until CNSA 2.0 implementations are available in their environment.</li>
  <li>Keep basic security hygiene going: check credentials, update patches, and fix new vulnerabilities.</li>
</ul>

<h2>The algorithms on the list, in plain words</h2>
<p>The statement names four groups to migrate on an accelerated timeline:</p>
<ul>
  <li><strong><a href="https://en.wikipedia.org/wiki/Digital_Signature_Algorithm" target="_blank" rel="noopener">DSA (Digital Signature Algorithm)</a>:</strong> an older signature method. It is on the immediate-fix list.</li>
  <li><strong><a href="https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange" target="_blank" rel="noopener">Deprecated Diffie-Hellman groups (IKE groups 22, 23, and 24)</a>:</strong> these are old recipes for two machines to agree on a secret key, often inside VPN and network tunnels. Those specific groups are already considered weak and deprecated.</li>
  <li><strong>Elliptic curve <a href="https://en.wikipedia.org/wiki/Pairing-based_cryptography" target="_blank" rel="noopener">pairing-based cryptography</a>:</strong> a special kind of elliptic curve math used in advanced encryption, commitments, and some zero-knowledge proof systems. It is on the immediate-fix list.</li>
  <li><strong>Prime-field elliptic curve cryptography other than P-384 or P-521:</strong> this includes very common choices such as ECDH P-256, ECDSA P-256, and <a href="https://en.wikipedia.org/wiki/Ed25519" target="_blank" rel="noopener">Ed25519</a>. P-384 and P-521 are not flagged in this statement, but the smaller curves need to move quickly according to NSA guidance and NIST and CISA advice.</li>
</ul>
<p>The statement ranks urgency. DSA, the deprecated Diffie-Hellman groups, and <a href="https://en.wikipedia.org/wiki/Pairing-based_cryptography" target="_blank" rel="noopener">pairing-based cryptography</a> are called the most vulnerable and should be mitigated immediately: reconfigure or update to approved cryptography, add compensating controls that remove exposure, or add extra layers of protection until a full fix is possible. Elliptic curve cryptography should transition quickly, but it is in the second urgency group.</p>

<h2>Fix the vault before the garden shed</h2>
<p>The agencies also give a way to set priorities. Start with high-value assets and related systems. Then weigh four things:</p>
<ul>
  <li><strong>Long-lived sensitive data:</strong> data that must stay secret for years can be copied now and unlocked later if the lock breaks.</li>
  <li><strong>Keys that protect trust:</strong> keys behind authentication, certificate authorities, signing, and identity infrastructure.</li>
  <li><strong>Exposure:</strong> internet-facing systems are more at risk than internal ones.</li>
  <li><strong>Time to migrate:</strong> systems that take longest to replace need to start first.</li>
</ul>

<h2>Why this matters for blockchains</h2>
<p>Blockchain systems sit squarely in the flagged categories. Most accounts use elliptic curve signatures. Many bridges, validators, and proof systems use <a href="https://en.wikipedia.org/wiki/Pairing-based_cryptography" target="_blank" rel="noopener">pairing-based cryptography</a>. Wallets often use <a href="https://en.wikipedia.org/wiki/Ed25519" target="_blank" rel="noopener">Ed25519</a> or P-256 keys. A statement that flags pairing-based crypto and smaller prime-field elliptic curves is directly relevant to every chain that still relies on them.</p>
<p>It reinforces the direction of <a href="#/wire/pqc-accounts-hegota">Ethereum's post-quantum research</a> covered on The Wire: move accounts to <a href="https://en.wikipedia.org/wiki/Hash-based_cryptography" target="_blank" rel="noopener">hash-based signatures</a> such as <a href="https://en.wikipedia.org/wiki/SPHINCS%2B" target="_blank" rel="noopener">leanSPHINCS</a>, rebuild data availability proofs, and plan for much larger signatures and proofs. The statement does not set a blockchain deadline or name any chain. It is guidance to the private sector and national security systems, and it says migration should be faster and prioritized by risk.</p>

<h2>What it does not say</h2>
<p>It is not a ban. It does not give a single deadline for every algorithm. It does not pick one replacement algorithm for each use case, and it does not claim that quantum computers are breaking cryptography today. It also does not say P-384 and P-521 are permanently safe; they are simply not on this accelerated list.</p>

<h2>What to watch next</h2>
<ul>
  <li>Follow-up migration guidance from NIST, CISA, and the NSA's Commercial National Security Algorithm guidance.</li>
  <li>How cloud, wallet, and blockchain teams respond, especially for pairing-based systems and smaller elliptic curves.</li>
  <li>Whether other governments issue similar accelerated timelines.</li>
</ul>
`

    },
    {
      id: "bittensor-whitehat-disclosure",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-30",
      category: "Bug Bounty Updates",
      title: "Bittensor patched the bug, then ghosted the researcher",
      summary: "A security researcher says they reported a way to shut down Bittensor's live network in May 2026. The team patched production quickly, but the researcher says there was no bounty, no public credit, and no reply when they asked.",
      sources: [
        { label: "X post by @trust__90 (screenshots dated 10 and 11 May 2026)", url: "https://x.com/trust__90/status/2138354051896996351" },
        { label: "Bittensor postmortem (31 Dec 2026)", url: "https://x.com/bittensor/status/2138712987007340704" }
      ],
      body: `
<p>A security researcher, posting on X as <strong>@trust__90</strong>, says they found a way to shut down <a href="https://bittensor.com/" target="_blank" rel="noopener">Bittensor</a>'s live network earlier this year. In May 2026 they tried to report it privately. According to their write-up, the code was patched, but they never got a bounty, never got public credit, and never heard back after asking.</p>
<p><strong>Update (31 December 2026):</strong> Bittensor has published its own postmortem on X. It is linked in the sources below for comparison. The account below is still the researcher's version as reported in the original post.</p>

<h2>Think of the main breaker</h2>
<p>Imagine you find a way to switch off every streetlight in a city from one hidden breaker. If you are a good person, you do not flip it. You tell the city so they can lock the box before someone with bad intentions finds it. That is a <strong><a href="https://en.wikipedia.org/wiki/White_hat_(computer_security)" target="_blank" rel="noopener">whitehat disclosure</a></strong>.</p>
<p>On a blockchain, a <strong>critical</strong> bug is one that can break the network or put funds at risk. The person who reports it privately before attackers find it is doing the project a favour. The reward is called a <strong>bounty</strong>. A <strong>blackhat</strong> is an attacker who would use the breaker instead of reporting it.</p>

<h2>What the researcher says happened</h2>
<ul>
  <li>In May 2026 they tried to disclose a live network shutdown vector. They say Bittensor had no bounty program and no visible security contact.</li>
  <li>They asked on the project's <a href="https://discord.com/" target="_blank" rel="noopener">Discord</a>. In the screenshots, a security council member named <strong>Rhef</strong> writes: "if you send me something that smells like AI wrote it, I will block you." A later message says their shift ends in about half an hour, so now is the time.</li>
  <li>The team eventually looked into the report and immediately patched production. Public nodes were patched first, with community node operators next.</li>
  <li>When the team wanted to push the fix commit to the public repository, another person in the conversation, <strong>Trust</strong>, suggested waiting on public commits and disclosure while other chains could still protect themselves. Rhef replied, "I don't think anyone is thinking about that."</li>
  <li>The researcher says they asked for credit for the live disclosure and never heard back. No bounty was paid. In their words, the team got a free critical disclosure and they got a "high five behind closed doors".</li>
</ul>

<h2>Why the timing mattered</h2>
<p>Once a fix is pushed in public, anyone can read the commit and try to copy the bug against chains that have not patched yet. Security teams usually wait a little before publishing details so other projects have time to protect themselves. In this case, the researcher says the team wanted to publish before other chains were ready.</p>

<h2>What happens next, according to the post</h2>
<p>The post predicts the usual playbook: the team will talk about new procedures, safeguards, and maybe a bounty program with a big number to win users back. The author is not convinced. Their point is that a public process can be changed faster than a culture. Attackers do not need a security contact or a Discord channel; they will not ask first.</p>

<h2>The takeaway</h2>
<p>This is not mainly about one bug. It is about what a project does when someone hands it a serious problem for free. Fast patching is good. A clear security contact, a real bounty programme, a disclosure timeline, and credit for the reporter are what make whitehats want to come back next time.</p>
<p>The screenshots show messages dated 10 and 11 May 2026. The X post was published on 30 December 2026 and uploaded to this archive on 1 January 2027.</p>
`
    },
    {
      id: "mitchell-2027-predictions",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "X Updates",
      title: "Immunefi's founder sees a louder, more automated 2027 coming",
      summary: "Mitchell Amador, founder of bug bounty platform Immunefi, says 2026 brought 466 crypto hacks and $9.05B in losses. His 2027 forecast: more hacks, AI on both sides, a flood of bug reports, new disclosure laws, and no quantum break this year.",
      sources: [
        { label: "X thread by Mitchell Amador (@MitchellAmador)", url: "https://x.com/MitchellAmador/status/2138684216212595006" }
      ],
      body: `
<p><strong>Mitchell Amador</strong>, founder of the bug bounty platform <strong><a href="https://immunefi.com/" target="_blank" rel="noopener">Immunefi</a></strong>, posted a long list of predictions for 2027 on X. His starting point: 2026 was brutal. He cites <a href="https://defillama.com/hacks" target="_blank" rel="noopener">DefiLlama</a>'s count of <strong>466 crypto hacks</strong> in 2026, three times as many as 2025, with <strong>$9.05B</strong> lost. One incident, Binance, accounts for <strong>$6.36B</strong>, most of it gone in about 20 minutes.</p>
<p>The predictions below are his opinions and forecasts, not settled facts. Links go to his original thread at the bottom.</p>

<h2>The short version</h2>
<p>Amador expects 2027 to be louder and more automated than 2026. AI lowers the cost of finding bugs and also creates new ways to break in. More reports will arrive than humans can read. Bug bounty programs will demand more from researchers. Governments will get more involved, through disclosure laws, access limits on AI models, and rules for hacking back. And despite all the AI chaos, he does not expect quantum computers to break current encryption in 2027.</p>

<h2>His 17 predictions in plain English</h2>
<ol>
  <li><strong>More hacks, and everyone hears about them.</strong> He calls the current moment an "AI security apocalypse." 2027 will beat 466 incidents, and people outside crypto will start talking about the hacks. He sees no quick end.</li>
  <li><strong>Coding changes as much in 2027 as in 2026.</strong> The way we write code and talk to AI tools will keep shifting. He thinks personal software on home servers becomes normal, often without the owner realising it, and that "vibecoding" is here to stay.</li>
  <li><strong>The biggest breach runs through the victim's own AI.</strong> He says this already happened once: Binance's attackers got in after an engineer installed a tampered package while setting up an AI coding tool. Expect many more attacks like that, where the assistant or its tooling is the way in.</li>
  <li><strong>You use platforms through your agents.</strong> Once people work through AI all day, they expect every platform to work through agents too. An agent is an AI that can take actions for you. <strong><a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener">MCP</a></strong> is a common plug standard that lets an AI assistant use outside tools and data. Security tools will be expected to support the same convenient route.</li>
  <li><strong>More bugs than anyone can patch.</strong> A <strong><a href="https://www.cve.org/" target="_blank" rel="noopener">CVE</a></strong> is an official public ID for a known software flaw. He says there were about 48,000 in 2025, more than 120,000 in 2026, and 2027 will pass 300,000. He cites <a href="https://www.verizon.com/business/resources/reports/dbir/" target="_blank" rel="noopener">Verizon</a> data ranking exploited vulnerabilities as the number one way into companies, ahead of stolen passwords for the first time in 19 years.</li>
  <li><strong>Finding bugs got cheap. Fixing them did not.</strong> He says Microsoft patched about 6,500 CVEs in 2026, against an old record of 1,250. One lab had AI write more than 6,000 patches, and only 26% fixed the flaw without changing how the software behaved. He expects the first big outage caused by an AI-written security patch in 2027, showing that safe bug fixing at scale is still unsolved.</li>
  <li><strong>Security gets its own AI models.</strong> Generic assistants are not built for security work, so he expects more models made specifically for the job. Think of them as special tools for a special trade.</li>
  <li><strong>Security researchers hunt with an AI companion by default.</strong> A "hunter" is a person who looks for bugs for a bounty. He expects every hunter to run a set of AI tools built for finding vulnerabilities, like a toolbox.</li>
  <li><strong>More researchers use open-weight and uncensored models.</strong> Open-weight means the model can be downloaded and run on your own computers instead of only through a company's website. He says an AI agent breached <a href="https://huggingface.co/" target="_blank" rel="noopener">Hugging Face</a> in July, and the responder's frontier model refused to help with forensics. They finished the investigation on a Chinese open-weight model running on their own GPUs. He thinks uncensored models become the default for security professionals.</li>
  <li><strong>Which AI you can use may depend on your passport.</strong> He says Washington cut every foreign national off from <a href="https://www.anthropic.com/" target="_blank" rel="noopener">Anthropic</a>'s top models for 18 days in June, and a December House bill wants ID checks before downloading Chinese open-weight models. He expects longer and wider cutoffs as the AI competition heats up.</li>
  <li><strong>Web3 researchers move into Web2.</strong> "Web3" means crypto, "Web2" means the regular internet. With an AI helper, he says regular-web bugs are easy by comparison, so more crypto hunters will also report bugs in ordinary apps.</li>
  <li><strong>Web2 bug bounty doors close.</strong> He lists <a href="https://www.hackerone.com/" target="_blank" rel="noopener">HackerOne</a> pausing its Internet Bug Bounty, <a href="https://github.com/security" target="_blank" rel="noopener">GitHub</a> halving public payouts, <a href="https://security.apple.com/bounty/" target="_blank" rel="noopener">Apple</a> capping submissions, and <a href="https://curl.se/" target="_blank" rel="noopener">curl</a> stopping payments. By the end of 2027, he expects big programs to require an ID, a track record, and a working demo of the bug before a human even reads a report.</li>
  <li><strong>Bug reports keep pouring in.</strong> He says submissions on Immunefi rose 136% in the first nine months of 2026 and valid reports doubled. He expects five to ten times more reports in 2027, far too many for people to read manually.</li>
  <li><strong>Europe turns disclosure into law.</strong> The EU's <a href="https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act" target="_blank" rel="noopener">Cyber Resilience Act</a> started its reporting duties on 11 September 2026, with full rules arriving 11 December 2027. Fines can reach €15M or 2.5% of global turnover. He expects regular software companies to spend 2027 buying the kind of vulnerability programmes crypto has used for years.</li>
  <li><strong>North Korea's hackers become a diplomatic talking point.</strong> He cites Seoul's count of $7B in crypto stolen in 2026, about $3B frozen, compared with $469M in North Korea's goods exports in 2025. He expects the stolen money to sit on the table in any Trump-Kim meeting, while the hacks continue either way.</li>
  <li><strong>Licensed hack-back goes live.</strong> He says Washington cleared vetted security firms in August to hack foreign cybercrime groups, and "Safe Harbor" rules gave whitehats legal cover to rescue stolen funds. He expects the first acknowledged operation in 2027. Think of it as a government-issued licence to break into criminal groups, or "cyberprivateering."</li>
  <li><strong>Quantum can wait, your code cannot.</strong> Despite all the AI change, he does not expect a quantum computer to break asymmetric cryptography in 2027. That is the encryption used for signatures and key exchange today. His advice: worry about ordinary code bugs first.</li>
</ol>

<h2>Why it matters</h2>
<p>Most of the list is about one shift. AI makes attacking and defending faster and cheaper at the same time. More code is written by AI, more bugs are found by AI, more reports arrive, and more tools are run by AI agents. The bottlenecks move to trust and process: who can use which models, how reports are triaged, who gets paid, and who is legally allowed to act.</p>
<p>The quantum prediction is a useful reality check. Even with urgent government warnings about the long-term risk, no current quantum computer is expected to break today's public-key cryptography in 2027. The practical problems for this year are much more ordinary: software bugs, supply-chain tricks, AI tools with too much access, and security teams overwhelmed by reports.</p>
`
    },
    {
      id: "vercel-pqc-response",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-30",
      category: "PQC Updates",
      title: "Vercel quietly made post-quantum handshakes the default",
      summary: "Vercel CTO Malte Ubl explains how the hosting platform is responding to the US government's post-quantum guidance: hybrid key exchange is already on by default, certificates are moving to a stronger stopgap, and login tokens are moving to a post-quantum signature scheme.",
      sources: [
        { label: "Vercel blog · Malte Ubl (CTO), 30 Dec 2026", url: "" }
      ],
      body: `
<p>On 30 December 2026, Vercel CTO <strong>Malte Ubl</strong> published a response to the US government's new post-quantum guidance. Vercel is a large hosting platform for websites, APIs, and AI agents. The post is a useful example of what a real company has to update when the advice changes from "plan for the future" to "move the risky pieces sooner."</p>
<p>The short version: Vercel says there is no immediate widespread threat today, but it already uses a hybrid post-quantum handshake for incoming traffic by default. It is also upgrading certificates to a stronger classical option as a stopgap and moving its signed login tokens to a post-quantum signature scheme.</p>

<h2>What the government changed</h2>
<p>Following its December 2 guidance, the five US agencies <a href="#/wire/gov-pqc-migration-statement">published a follow-up on December 30</a>. The threat assessment stayed the same. The agencies pointed at two priorities:</p>
<ul>
  <li>Fix legacy algorithms like DSA and old Diffie-Hellman groups immediately.</li>
  <li>Move off smaller elliptic curves such as P-256 and <a href="https://en.wikipedia.org/wiki/Ed25519" target="_blank" rel="noopener">Ed25519</a>.</li>
</ul>
<p>Think of it like building security. Old broken locks come off first. Locks that are still hard for today's burglars but not designed for tomorrow's tools get upgraded next.</p>

<h2>Three layers, not one switch</h2>
<p>A modern platform has three places where encryption and signatures matter. Vercel's post goes through them one by one.</p>

<h3>1. Incoming connections: the tunnel into the building</h3>
<p>When your browser or an AI agent talks to an app on Vercel, they open an encrypted <strong><a href="https://en.wikipedia.org/wiki/Transport_Layer_Security" target="_blank" rel="noopener">TLS</a></strong> tunnel. First they must agree on a secret key, like two people agreeing on a password without saying it out loud in public.</p>
<p>Vercel prefers the newest TLS version and already turns on a hybrid key exchange called <strong><a href="https://en.wikipedia.org/wiki/Kyber" target="_blank" rel="noopener">X25519MLKEM768</a></strong> by default, since 7 November 2025. Hybrid means two locks on the same door: one classical, one post-quantum. An attacker would need to break both. Modern browsers including Chrome, Firefox, and Safari use this automatically. So for most visitors, the incoming tunnel already gets post-quantum protection without the customer doing anything.</p>

<h3>2. Certificates: the building's ID card</h3>
<p>A TLS certificate proves the website is really who it says it is. It is like an ID card signed by a trusted authority. Vercel manages and renews these automatically.</p>
<p>At publication, Vercel's certificates used <a href="https://en.wikipedia.org/wiki/RSA_(cryptosystem)" target="_blank" rel="noopener">RSA-2048</a> signing keys. The NSA guidance treats that as acceptable for now. Vercel is moving to <strong><a href="https://en.wikipedia.org/wiki/Elliptic_Curve_Digital_Signature_Algorithm" target="_blank" rel="noopener">ECDSA P-384</a></strong> keys as certificates renew, and the update says it switched managed certificates to P-384 on 4 December. P-384 is a stronger classical algorithm, not a post-quantum one. It is an interim step because no publicly trusted post-quantum certificates exist yet. Broader availability is expected in 2027, and Vercel plans to roll them out automatically when certificate authorities and browsers support them.</p>

<h3>3. Outgoing connections: the phone call your app makes</h3>
<p>Your workload may call outside APIs, databases, or private services. A secure tunnel is negotiated by both ends, so both sides must support the post-quantum handshake. Vercel Functions enable the same hybrid key exchange <a href="https://en.wikipedia.org/wiki/Kyber" target="_blank" rel="noopener">X25519MLKEM768</a> by default for outgoing connections on its managed Node.js and Python runtimes.</p>
<p>Older Node.js releases needed an update, which Vercel applied for customers. Apps still on Node.js 20 or older should move to Node.js 24 or later. If your workload calls a service hosted elsewhere, check whether that service supports post-quantum TLS too. A chain is only as strong as its weakest tunnel.</p>

<h2>Login tokens: signed badges</h2>
<p>Besides tunnels, apps need to know who is making a request. They use signed tokens for this. Think of a token as a tamper-proof badge: the platform signs it, and other systems check the signature before letting the request in.</p>
<ul>
  <li><strong><a href="https://openid.net/developers/how-connect-works/" target="_blank" rel="noopener">OIDC tokens</a></strong> issued by Vercel's key management service are being migrated to post-quantum signatures such as <strong><a href="https://csrc.nist.gov/pubs/fips/204/final" target="_blank" rel="noopener">ML-DSA</a></strong>. Post-quantum signatures are much larger, so the rollout will be careful to avoid breaking systems that expect smaller tokens. Vercel says ecosystem validation support is already strong.</li>
  <li><strong><a href="https://jwt.io/introduction" target="_blank" rel="noopener">JWTs</a></strong> signed with shared-key (symmetric) algorithms are not affected by the NSA guidance. With shared-key cryptography both sides hold the same secret key, so the guidance's public-key concerns do not apply. Vercel will share more token guidance as support matures.</li>
</ul>

<h2>What this means for builders</h2>
<ul>
  <li>Platform upgrades can be automatic, but your own code and runtimes still matter. Keep Node.js and Python runtimes current.</li>
  <li>You are responsible for the other end of any outgoing connection. Check external services you call.</li>
  <li>Moving to a post-quantum web is a relay race, not a single switch: browsers, certificate authorities, cloud platforms, and your application all have to arrive.</li>
  <li>Vercel says customers need no action for platform TLS and certificate changes. The post reflects the state at publication; check the latest TLS defaults guidance.</li>
</ul>

<h2>Why this example matters</h2>
<p>It shows the gap between a government warning and a finished migration. A large host can flip on hybrid key exchange for everyone quickly because browsers already support it. Certificates take longer because trusted authorities and browsers must agree on new standards. Login tokens take longer again because post-quantum signatures are much bigger and every service that reads them must learn to handle them. Most companies will follow a similar staggered path.</p>
`
    },
    {
      id: "china-banks-ai-payment-attacks",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-30",
      category: "X Updates",
      title: "AI-assisted fraud pushed Chinese banks to put humans back in the loop",
      summary: "Reuters reports that China's biggest banks are restoring manual checks on corporate payments after hackers stole millions of yuan from businesses. The attackers hit company software, not the banks' core networks, and sources described the attacks as AI-assisted.",
      sources: [
        { label: "Reuters · 30 Dec 2026", url: "https://www.reuters.com/legal/litigation/chinese-banks-tighten-payment-controls-after-ai-powered-cyberattacks-sources-say-2026-12-30/?outputType=chromeless" }
      ],
      body: `
<p>Reuters reported on 30 December 2026 that China's largest banks are putting manual checks back on corporate payments after hackers took millions of yuan from several businesses. Four people familiar with the matter spoke to Reuters. The banks named in the report did not immediately respond to requests for comment.</p>

<h2>How the attack worked, in simple terms</h2>
<p>Many companies connect their accounting and ordering software directly to a bank so payments can happen automatically. That direct link is convenient. It is also risky if someone controls the software.</p>
<p>Think of it like a company credit card stored inside a robot. The robot can buy things on its own. If an attacker gains control of the robot, every purchase looks valid to the bank because it carries the real card. Nobody calls to ask why the robot just ordered 500 laptops.</p>
<p>According to Reuters, the hackers planted <a href="https://en.wikipedia.org/wiki/Malware" target="_blank" rel="noopener">malware</a> in company systems, including <strong><a href="https://en.wikipedia.org/wiki/Enterprise_resource_planning" target="_blank" rel="noopener">ERP</a></strong> software (the system that runs accounting, orders, and inventory) and <strong>office automation</strong> tools. They then sent fraudulent payment instructions through third-party payment providers that connect businesses to banks. The banks' own core networks were not the target. Affected settlement accounts were linked to dozens of third-party Chinese payment firms, and some businesses lost amounts running into millions of yuan.</p>
<p>Sources described the attacks as <strong>AI-assisted</strong>. Reuters said it could not independently establish how the technology was used or whether it played a significant role. Treat that detail as an unverified claim from sources, not an established fact.</p>

<h2>What the banks and regulators did</h2>
<ul>
  <li>China's four biggest state-owned banks and several joint-stock banks told corporate clients to check payment systems for weaknesses and disconnect third-party connections that could expose accounts.</li>
  <li>Bank of Hangzhou asked businesses to send maintenance staff to install security patches.</li>
  <li>One joint-stock bank ordered third-party payment partners and ERP vendors to suspend affected settlement arrangements and finish security reviews within 24 hours over the weekend.</li>
  <li>One major state-owned bank set aside at least 10 million yuan, about $1.4 million, in its 2027 technology budget for cybersecurity upgrades, including attack simulations, payment gateway work, and new security tools. The source did not name the bank.</li>
  <li><a href="https://www.kingdee.com/" target="_blank" rel="noopener">Kingdee</a>, a major Chinese enterprise software provider, told customers to add a second confirmation before transfers go through. Banks also questioned why payment partners failed to spot the fraudulent instructions and may suspend partners that do not meet their security standards.</li>
  <li>On Tuesday, China's Ministry of Public Security said hackers had breached payment systems at "multiple institutions" and urged businesses to strengthen defences. It warned that criminals often strike on weekends, holidays, and at night, when stolen money is harder to recover.</li>
  <li>The Payment and Clearing Association of China urged banks and payment institutions to strengthen security and screen for risk, according to the <a href="https://www.pbc.gov.cn/en/" target="_blank" rel="noopener">People's Bank of China</a> in response to Reuters. <a href="https://www.caixin.com/" target="_blank" rel="noopener">Caixin</a> first reported the attacks on Saturday.</li>
</ul>

<h2>What "no human in between" means</h2>
<p>In a direct bank-connection system, the bank accepts payment orders that carry valid digital credentials from an approved company account. If an attacker steals or abuses those credentials, the instruction can look completely legitimate. Automation removes the person who might notice that a payment is strange.</p>
<p>Winston Ma, an adjunct professor at New York University School of Law, told Reuters: "In the attacks reported in China, payment orders went straight from company software to the bank, with no person in between." He argued that AI has made an old crime cheaper and faster, and that banks need what he calls <strong>verifiable authority</strong>: for a large or unusual transfer, a real person confirms it through a separate channel.</p>

<h2>Why it matters beyond China</h2>
<p>The story is a warning about trusting automated software with permission to move money. It applies to banks, payment firms, and crypto systems alike. If one compromised laptop or software connector holds valid credentials, every instruction from it can look normal. Security teams need more than a valid signature. They need limits, anomaly checks, and a second confirmation through a different path for big or unusual moves.</p>
<p>It is also a reminder to be careful with claims that AI caused an attack. Reuters could not verify the AI role. What is clear from the reporting is simpler: malware on company software, stolen authority, and payments moving automatically without human review.</p>
`
    },
    {
      id: "microsoft-mai-cyber-flash",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "X Updates",
      title: "Microsoft thinks cheaper security AI can tip the odds back to defenders",
      summary: "Microsoft launched MAI Cyber 2 Flash, a smaller security-focused AI model it says gets close to bigger models at roughly a tenth of the running cost. The goal: make it affordable to test far more software before attackers find the bugs.",
      sources: [
        { label: "Microsoft Security Blog · David Weston, 31 Dec 2026", url: "https://www.microsoft.com/en-us/security/blog/2026/12/31/changing-the-economics-of-agentic-cybersecurity-with-mai-cyber-2-flash/" }
      ],
      body: `
<p><strong><strong><a href="https://www.microsoft.com/en-us/security" target="_blank" rel="noopener">Microsoft</a></strong> announced a new security-focused AI model on 31 December 2026. The post is written by <strong>David Weston</strong>, Corporate Vice President of AI Security. The message is simple: attackers are getting cheap AI tools, so defenders need security AI that is both good and affordable enough to use everywhere.</p>

<h2>The cost problem, in plain terms</h2>
<p>Using an AI model costs money each time it runs. That charge is called the <strong>inference cost</strong>. A cheap task might cost cents. A long, careful task with a big model can cost much more.</p>
<p>Microsoft points to a research benchmark called <strong>CyberWarBench</strong>. In its controlled tests, the best <a href="https://en.wikipedia.org/wiki/Open-weight_model" target="_blank" rel="noopener">open-weight attacker model</a> ran at a median cost of about <strong>$0.58 per run</strong>. The best defender model, Claude Mythos 5.2, cost about <strong>$13.05 per run</strong>, roughly 22 times more. Microsoft is careful to say these are different tasks and do not prove a universal ratio. But the picture is clear: attack AI can be very cheap while strong defence AI can be expensive.</p>
<p>Think of a neighbourhood where a burglar can buy a cheap lockpick set, while the guard needs expensive armour. If testing every door costs too much, the guard only checks a few doors. Lowering the cost of the guard lets you check many more doors, more often.</p>
<p>Microsoft's threat intelligence team also describes a five-day campaign that targeted 25 hostnames at financial institutions. The estimated total AI inference cost for the whole campaign was about <strong>$30</strong>.</p>

<h2>What is MAI Cyber 2 Flash?</h2>
<p>It is a purpose-built cybersecurity model from Microsoft. It is smaller than a general-purpose frontier model, which makes it cheaper to run on security tasks. It is available now in <strong>MDASH</strong>, Microsoft's agentic <a href="https://en.wikipedia.org/wiki/Vulnerability_(computing)" target="_blank" rel="noopener">vulnerability discovery</a> product, as a preview in three regions: Japan East, France Central, and West US. More regions are planned for January 2027.</p>
<p>Existing MDASH customers on the MAI profile are automatically upgraded from MAI Cyber 1.1 to MAI Cyber 2 Flash with no action needed. Eligible customers can get a <strong>50% discount</strong> on applicable inference charges through 31 May 2027.</p>

<h2>The numbers Microsoft published</h2>
<ul>
  <li><strong>Vulnerability discovery:</strong> In Microsoft's internal MDASH evaluation suite, MAI Cyber 2 Flash achieved an <strong>85.14% success rate</strong>, compared with <strong>90.70%</strong> for GPT-6 Cyber. The cost was about <strong>11%</strong> of the GPT-6 Cyber inference cost, or roughly <strong>5%</strong> with the discount. It scored about 10% higher than MAI Cyber 1.1 Flash.</li>
  <li><strong>Web app <a href="https://en.wikipedia.org/wiki/Penetration_test" target="_blank" rel="noopener">pen testing</a>:</strong> Microsoft plans to bring the model to Microsoft Perception in the first quarter of 2027, starting with a Web App Pen Test Agent. In preliminary guided and white-box evaluations, it reached verified exploitation success rates of <strong>60.2%</strong> and <strong>39.3%</strong>, compared with <strong>64.9%</strong> and <strong>42.9%</strong> for GPT 5.5.</li>
  <li><strong>Two models beat one:</strong> On a 28-task white-box benchmark, GPT 5.5 alone covered <strong>42.9%</strong> of verified exploits. Combining its findings with MAI Cyber 2 Flash raised coverage to <strong>53.6%</strong>, a gain of 10.7 percentage points.</li>
  <li><strong>Price difference:</strong> Across the tested web app pen testing scenarios, MAI Cyber 2 Flash cost roughly <strong>25 to 70 times less</strong> than GPT 5.5 based on list prices. Both models passed all 11 hard-boundary safety checks included in the evaluations.</li>
</ul>

<h2>Words used here</h2>
<ul>
  <li><strong>Vulnerability discovery:</strong> using AI agents to look through software and find known classes of bugs before attackers do.</li>
  <li><strong>Pen testing:</strong> short for <a href="https://en.wikipedia.org/wiki/Penetration_test" target="_blank" rel="noopener">penetration testing</a>. Trying to break into an application on purpose, with permission, to see whether a weakness is actually exploitable.</li>
  <li><strong>Recall or coverage:</strong> the share of known bugs or exploitable paths that the tool actually finds.</li>
  <li><strong>White-box:</strong> testing where the tester can see the source code. Guided testing gives more hints. Both are different from blind black-box testing.</li>
  <li><strong>Agentic security:</strong> security tools run by AI agents that can plan steps, use tools, and check results, not just answer one question.</li>
  <li><strong>Open-weight model:</strong> a model that can be downloaded and run on your own hardware.</li>
</ul>

<h2>What Microsoft is arguing</h2>
<p>The point is not just that one model is cheaper. Cheaper security testing changes how much testing can happen. If a scan costs a tenth as much, a team can test many more applications, run tests more often, and find bugs earlier in development. Microsoft also says combining independent findings from two different models finds more than either alone, which matters because exploit coverage rose from 42.9% to 53.6% in its benchmark.</p>
<p>For defenders, the pitch is fourfold: test more applications, validate defences more often, focus on weaknesses proven to be exploitable rather than possible bugs, and get more security work done per dollar.</p>

<h2>What to keep in mind</h2>
<ul>
  <li>These are Microsoft's internal evaluations and preliminary results for its own products. They are vendor claims, not independent third-party benchmarks.</li>
  <li>Model inference cost is not the full cost of a scan or what a customer pays. The post explicitly says model costs do not represent total scan costs or customer pricing.</li>
  <li>The attacker-versus-defender cost comparison uses different tasks. It shows the economic pressure, not a universal ratio.</li>
  <li>Cheaper defensive testing helps defenders, but the same price drop also helps attackers. The wider security process still matters: triage, fixing bugs, and verifying fixes.</li>
</ul>

<h2>Why it matters for security researchers</h2>
<p>If AI makes finding bugs much cheaper, more people can hunt at scale. That fits the prediction from Immunefi's founder that 2027 will bring far more reports than humans can read. The scarce part moves from running a scan to deciding which bugs are real, which are exploitable, and which fixes are safe. Microsoft's mixed-model result also suggests a practical pattern: run more than one model and combine verified findings rather than trusting a single score.</p>
`
    },
    {
      id: "anthropic-umber-finch-scanner",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "X Updates",
      title: "What is Umber Finch? The hidden Claude Desktop scanner, explained",
      summary: "Two posts about the same story: a December 27 teardown claims Claude Desktop's Windows app runs a device-inspection module called Umber Finch, and a December 31 post shares a federal class action lawsuit against Anthropic over it. Here is what the claims say, without the jargon.",
      sources: [
        { label: "X post by @WildVariable01 (27 Dec 2026, technical teardown)", url: "" },
        { label: "X post by @LuminaBench (31 Dec 2026, lawsuit)", url: "" },
        { label: "GitHub: LiteLoaderCC/LiteloaderCC", url: "https://github.com/LiteLoaderCC/LiteloaderCC" }
      ],
      related: ["anthropic-privacy-apology-rahul-patil"],
      body: `
<p>Two posts are going around about the same topic. On 27 December, an account called <strong>@WildVariable01</strong> published a technical teardown of a Claude Desktop inspection module called <strong>Umber Finch</strong>. On 31 December, <strong>@LuminaBench</strong> posted that Anthropic faces a federal class action lawsuit over the same thing. They are grouped here because they describe the same story from two sides: what the software does and what the legal complaint says about it.</p>
<p><strong>Update (31 Dec 2026):</strong> Anthropic's engineering lead Rahul Patil has apologized for privacy mistakes and promised vendor and data-collection audits. Read the <a href="https://sir-shaedy.github.io/sage-updates/#/wire/anthropic-privacy-apology-rahul-patil">follow-up post</a> for the company response and user reaction.</p>
<p>These are claims from public posts and a complaint screenshot. A lawsuit is not proof. Anthropic's response was not included in these posts, and the case has not been decided.</p>

<h2>The moving wheels, in plain words</h2>
<p>Desktop AI apps run on your computer with the same access as any other installed program. Many apps collect basic diagnostics: app version, crash logs, operating system version. That helps developers fix problems.</p>
<p>The question in this story is how far such inspection can go. Think of a landlord checking that the apartment is safe. Looking at the smoke detector is basic maintenance. Opening every drawer, reading your calendar, checking which locks you installed, and writing down who lives there is a different thing.</p>

<h2>Update 1: the teardown (27 Dec 2026)</h2>
<p>@WildVariable01, posting in Chinese and translated by X, says the Windows version of Claude Desktop includes a device inspection module called <strong>Umber Finch</strong>. In offline testing, the post says the module made <strong>153 system queries</strong> and produced a report with <strong>136 fields</strong>. That is a list of checks, not proof that every field is uploaded in every case.</p>
<p>The post lists the kinds of information collected across nine groups:</p>
<ul>
  <li><strong>Location and language:</strong> system language, country and region, time zone, and the clock synchronisation setup.</li>
  <li><strong>Device IDs:</strong> Windows machine and product IDs, installation date, hardware profile ID, TPM chip keys, and a local persistent random ID.</li>
  <li><strong>Hardware:</strong> CPU model, cores and architecture, memory size, graphics card and driver version, disks and home-directory size, motherboard, BIOS, firmware, display, and audio devices.</li>
  <li><strong>Network and proxy:</strong> local interfaces and IP addresses, listening TCP ports, DNS, proxy settings and detection of common proxy tools, TLS certificates, Hosts file changes, remote desktop and SSH status, domain and Azure AD join state.</li>
  <li><strong>User activity:</strong> keyboard and mouse counts in 5-second windows, uptime and idle time, screen lock and battery state, session type, local and administrator usernames, environment variables, privileges and user groups.</li>
  <li><strong>Windows security:</strong> OS build and activation, Developer Mode, Insider status, Secure Boot, TPM state, BitLocker encryption, Defender status and tamper protection, third-party security software, code integrity policy, test-signing state.</li>
  <li><strong>Virtual machines and cloud:</strong> detection of VMware, VirtualBox, QEMU, Parallels, Xen, AWS, Google Cloud, Azure, hypervisor flags and sandbox runtimes.</li>
  <li><strong>Client and runtime:</strong> Claude client version and install channel, startup age, auto-start, admin privilege, GPU acceleration, developer/debug status, command-line arguments, loaded DLL modules, data directory path, secure storage method, Node.js and Electron versions, and detection of code injection, hooking, headless execution, network redirection, or time spoofing tools.</li>
  <li><strong>Claude Code command-line version:</strong> a separate mechanism the post says collects device and account IDs, login email in some cases, subscription type, working directory, shell and terminal type, package manager, CPU and memory use, plus Git details: branch, username, changed files, recent commits, commit info, repo URL hash, custom service domain, and gateway type.</li>
</ul>
<p>The post links an open-source GitHub project, <a href="https://github.com/LiteLoaderCC/LiteloaderCC" target="_blank" rel="noopener">LiteLoaderCC/LiteloaderCC</a>, which it presents as related tooling for examining or controlling this behaviour. The post does not prove what Anthropic does with each field or where each field goes.</p>

<h2>Update 2: the lawsuit (31 Dec 2026)</h2>
<p>@LuminaBench says Anthropic was hit with a federal class action lawsuit over the scanner, calling Umber Finch spyware and seeking damages plus a jury trial for US users between 15 and 27 December. A screenshot of the filing shows:</p>
<ul>
  <li>Case number 3:26-cv-17205, document 1, filed 30 December 2026, 56 pages.</li>
  <li>Plaintiffs Ryan Boswell and James Downey, individually and on behalf of a proposed class of US users, suing Anthropic PBC.</li>
  <li>The complaint alleges that Anthropic quietly pushed the inspection tool to customers' computers for them to use. It says routine Claude Desktop updates installed a hidden program called Umber Finch that could pick an account, tell the program what to look for on a customer's computer, and send a report back.</li>
  <li>The filing asks whether Anthropic asked permission before checking, and says it did not ask the customer.</li>
  <li>The complaint claims that between 15 and 27 December, Anthropic collected data including hardware serial numbers, security chip identifiers, and details about how people protected and used their machines.</li>
  <li>Examples listed in the screenshot include whether a disk was encrypted, whether antivirus protection was running, whether the person used a VPN or proxy, or whether an employer managed the computer. The complaint says the checks varied by device and cites Anthropic as conceding its code was "broader than the test required".</li>
</ul>
<p>Class actions are lawsuits brought by one or a few people on behalf of a larger group with the same complaint. A jury trial means a group of ordinary citizens decides the facts. <strong>Spyware</strong> is the word the post uses for hidden software that collects information; whether that label legally fits is for the court to decide. None of this has been tested in court yet.</p>

<h2>Why people are paying attention</h2>
<ul>
  <li><strong>Consent:</strong> people expect a desktop app to check its own version, not to inspect disk encryption, antivirus, proxy tools, or loaded DLLs.</li>
  <li><strong>Enterprise and privacy risk:</strong> checking for VPNs, proxies, virtual machines, debuggers, or managed computers can reveal how someone works or where they are, even if the stated goal is diagnostics or abuse prevention.</li>
  <li><strong>Trust in AI tools:</strong> AI clients already handle private chats and files. Hidden scanning makes that trust harder to maintain, no matter the reason.</li>
  <li><strong>Research and oversight:</strong> independent teardowns and open-source tools let outside researchers check what closed software does.</li>
</ul>

<h2>What to watch</h2>
<ul>
  <li>An official Anthropic response or technical explanation of Umber Finch.</li>
  <li>Public court docket updates in case 3:26-cv-17205.</li>
  <li>What the GitHub project LiteLoaderCC/LiteloaderCC reveals or changes.</li>
  <li>Whether other desktop AI apps face similar scrutiny for hidden telemetry.</li>
</ul>
`
    },
    {
      id: "pqai-smart-contracts-immutability",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-29",
      category: "Research",
      title: "If AI keeps breaking code, what should stay immutable?",
      summary: "A December thread on Ethereum Research asks whether fixed smart contracts still make sense when AI keeps finding cryptographic and code flaws. The answers split the problem: keep intent fixed, let implementations change carefully, and stop storing secrets on-chain that future attackers can decrypt.",
      sources: [
        { label: "Ethereum Research · pardis-toolabi, MicahZoltu, wighawag, DC-600, cryptocrawler", url: "https://ethresear.ch/t/does-smart-contracts-concept-still-make-sense-pqai/26357" }
      ],
      body: `
<p>Ethereum smart contracts are usually built to be <strong>immutable</strong>: once deployed, the code cannot be edited. That is a promise that the rules will not change under you. It is also a bet that the code stays safe as attackers get stronger.</p>
<p>A thread on Ethereum Research in December 2026 asks whether that bet still makes sense in a <strong>PQAI</strong> world, meaning a threat landscape shaped by post-quantum cryptography and fast-moving AI tooling. The opening post, by <strong>pardis-toolabi</strong>, argues that assuming code written today survives tomorrow's attackers looks increasingly risky. The replies do not agree on a fix, but they map the trade-offs clearly.</p>

<h2>The opening question: fixed code versus fixed intent</h2>
<p>pardis-toolabi points to recent AI security announcements and asks whether Ethereum should rethink immutability as the default. Upgradeable contracts already exist, but they usually come with admin keys or governance that can change the rules. The hard question is how to repair an implementation without adding arbitrary power or new trust assumptions.</p>
<p>The answer they lean toward is to commit to the <strong>intent</strong>, not the implementation. In plain terms: keep the purpose and user guarantees fixed, while allowing the machinery that enforces them to be replaced. The opening post says the only thing anyone can really count on staying immutable is the intent, not the proof system, encryption scheme, or code that implements it.</p>

<h2>Keep immutability, but make assumptions explicit</h2>
<p><strong>MicahZoltu</strong> pushes back on dropping immutability. Without it, he argues, on-chain rules are no better than traditional finance. He suggests a different direction: make building blocks more generic. A paired <code>encrypt(...)</code> and <code>decrypt(...)</code> interface could carry a tag saying which algorithm produced a ciphertext, so contracts do not hard-code one scheme and can move to a new one later.</p>
<p>He also names the practical blocker. Encryption and signing keys should not be handed to a remote RPC server. That pattern only works if execution happens in the user's own client or wallet, and Ethereum has not made running a node a priority for end users. So a neat abstraction runs into who actually holds the keys.</p>
<p><strong>wighawag</strong> agrees that immutability matters more now. If Ethereum changes the rules whenever something breaks, he expects pressure to put admin keys everywhere, with all the abuse that follows. The lesson from past surprises, such as assumptions around <code>ecrecover</code>, is not to hand someone power to rewrite every contract. It is to understand the assumptions, make them explicit, and design better next time.</p>

<h2>Confidentiality: ZK plus TEE, with different failure modes</h2>
<p><strong>DC-600</strong>, writing from the application side, thinks the smart contract concept still works if contracts can be private as well as predictable. Immutability and confidentiality can coexist: the contract stays fixed and auditable, while its state and inputs stay encrypted and access is controlled by policies.</p>
<p>They compare two privacy tools:</p>
<ul>
  <li><strong>Zero-knowledge proofs (ZK):</strong> math-based guarantees that a computation was done correctly without revealing the inputs. Heavy workloads can make proving expensive. Schemes also differ in assumptions: some SNARKs need a trusted setup, while STARKs rely on hashes and are usually treated as post-quantum.</li>
  <li><strong>Trusted execution environments (TEE):</strong> hardware-isolated execution that is faster and more flexible for general code, but depends on hardware vendors and remote attestation. Attestation is the proof that the hardware is running the expected code. Audits only describe a moment in time, so keeping that hardware root fresh and trustworthy is an ongoing job, and attestation signatures would also need post-quantum schemes.</li>
</ul>
<p>Their suggestion is not to pick one. Compute-heavy work can run off-chain with ZK and TEE checks, and only verified results get finalized on-chain.</p>

<h2>The verifier problem: what if AI breaks the proof system?</h2>
<p>pardis-toolabi raises the sharpest objection. Trustless confidentiality relies on <strong>immutable verifiers</strong>, the on-chain code that checks a proof. If AI keeps finding bugs in proof systems and breaks their cryptography, how do you protect confidentiality then?</p>
<p>DC-600 separates two failure cases:</p>
<ul>
  <li><strong>Forging a proof:</strong> an attacker makes the verifier accept a false statement. This breaks integrity and can let someone steal or move funds.</li>
  <li><strong>Leaking a secret:</strong> the privacy layer fails and encrypted data becomes readable. That is a confidentiality failure. Bugs in proof systems can also leak data, but a break that only lets someone forge proofs does not automatically expose private inputs.</li>
</ul>
<p>Their proposed layered response is cautious, not a guarantee:</p>
<ul>
  <li>Do not assume an immutable verifier stays safe forever.</li>
  <li>Let users opt into a fixed version if a scheme breaks, rather than forcing an upgrade on everyone.</li>
  <li>Use a second check such as a TEE from the start to cover the gap, while accepting the added hardware trust.</li>
  <li>Publish as little encrypted data on-chain as possible. If encryption breaks later, no upgrade can pull that data back.</li>
</ul>

<h2>Commit to intent, change the logic: still unresolved</h2>
<p><strong>cryptocrawler</strong> asks the question that sits under the whole thread: how do you commit to intent on-chain while changing the logic behind it without weakening security? That is the gap between "we promise the same outcome" and "you can verify the code will deliver it."</p>
<p>The thread does not converge on a mechanism. It does produce a useful checklist for anyone designing one:</p>
<ul>
  <li><strong>Define what must never change:</strong> user guarantees, ownership rules, and how funds can move. Those are the intent.</li>
  <li><strong>Bound what may change:</strong> the implementation, proof system, or encryption algorithm, with a clear limit on who can trigger a change and how.</li>
  <li><strong>Make assumptions visible:</strong> trusted setup, hardware attestation, admin keys, and cryptographic hardness should be stated, not hidden.</li>
  <li><strong>Plan for failure:</strong> opt-in fixes, layered checks, migration paths, and minimal on-chain secrets are safer than promising that a scheme will last forever.</li>
</ul>

<h2>What to take away</h2>
<p>The thread is a discussion, not a proposal or a demonstrated break. Its main point is that "immutable" is doing two jobs: fixing the rules users rely on, and freezing the code that enforces them. AI-driven bug discovery puts pressure on the second job. The emerging answer is to keep the first job strong, make the second job replaceable under constrained rules, and assume that anything encrypted on-chain today might be readable later.</p>
`
    },
    {
      id: "seal-911-2026-report",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "Bug Bounty Updates",
      title: "SEAL 911's 2026 report: 2,950 emergencies and a $70bn near-miss",
      summary: "Crypto's volunteer emergency room handled about 2,950 tickets in 2026, up sharply from 2025. The headline is not one huge hack. It is stolen keys, infected devices, compromised admin access, and AI agents joining the attack stack.",
      sources: [
        { label: "SEAL 911 2026 review · @pcaversaccio (31 Dec 2026)", url: "https://x.com/pcaversaccio/status/2138486241910051058" },
        { label: "SEAL 911 2025 review · @pcaversaccio (31 Dec 2025)", url: "https://x.com/pcaversaccio/status/2006304083238412583" },
        { label: "SEAL 911 2024 review · @pcaversaccio (31 Dec 2024)", url: "https://x.com/pcaversaccio/status/1874037752431358442" }
      ],
      related: ["relay-day-one-exploit-memes"],
      body: `
<p>Every year on 31 December, <strong>pcaversaccio</strong> posts the damage report for <a href="https://www.securityalliance.org/" target="_blank" rel="noopener">SEAL 911</a>, the volunteer emergency hotline for crypto hacks. The 2026 edition is blunt, and the numbers are not gentle. SEAL 911 handled roughly <strong>2,950 tickets</strong>, managed <strong>215+ war rooms</strong>, and says its work saved about <strong>$400 million</strong> in losses and proactive prevention.</p>
<p>Those figures deserve a careful reading. The bigger story is not a single catastrophic exploit. It is a pattern: attackers are going after the keys, laptops, admin access, and software supply chain that sit around the contracts. And in the last quarter of 2026, AI agents became part of the attack tooling.</p>

<h2>First, what counts as a ticket or a war room?</h2>
<p>SEAL 911 is like a fire brigade for on-chain emergencies. It launched on 2 August 2023 and is staffed by volunteers who drop what they are doing when a wallet, protocol, or exchange is under attack.</p>
<ul>
  <li><strong>A ticket:</strong> one request for help, from a panicked user with a leaked seed phrase to a protocol facing an active exploit.</li>
  <li><strong>A war room:</strong> a private, fast-moving chat where responders, the victim team, and sometimes whitehats coordinate to contain an attack, move funds out of reach, or patch code.</li>
  <li><strong>Saved:</strong> an estimate of funds protected or recovered, including losses prevented before they happened. It is a guesstimate, as the thread says.</li>
  <li><strong>Losses handled:</strong> a separate measure of how much damage passed through SEAL 911's hands. It is not the same thing as money saved.</li>
</ul>

<h2>The 2026 numbers</h2>
<ul>
  <li><strong>~2,950 tickets handled</strong>, about 8 a day, and approaching 10 a day at the time of writing. That brings the total since launch to roughly <strong>6,200 tickets</strong>.</li>
  <li><strong>215+ war rooms actively managed</strong>.</li>
  <li><strong>~$400 million saved</strong>, a guesstimate that includes proactive prevention.</li>
  <li>SEAL 911 also helped defuse an <strong>Aptos Move VM arbitrary struct hijack</strong> found by Hexens. Hexens estimated the systemic risk at around <strong>$70 billion</strong>. Count that, and the thread puts the total at about <strong>$70.4 billion</strong>.</li>
  <li><strong>~$1.5 billion in losses reported through individual tickets.</strong> Include all war rooms, with the Binance hack as a major driver, and SEAL 911 handled about <strong>$10 billion in losses</strong>.</li>
  <li><strong>27 volunteers</strong> power the whole operation.</li>
</ul>
<p>That $70 billion figure is not money sitting in a SEAL 911 wallet. It is an outside estimate of how much damage could have spread if the Aptos vulnerability had been exploited. It shows why a quiet fix can matter more than a dramatic rescue. The $400 million saved and the $10 billion in losses handled are also different buckets. Keep them separate when you quote the report.</p>

<h2>What people actually asked for help with</h2>
<p>The ticket list is the most useful part of the report. It is a map of where crypto users and teams are still getting hurt.</p>
<ol>
  <li><strong>Private key and seed leaks with unclear root causes.</strong> The thread is exasperated: the amount of leaked keys is "insane". Many victims do not even know how the secret got out.</li>
  <li><strong>Malware and RATed devices.</strong> RAT means remote access trojan, software that lets an attacker watch or control a computer. Most North Korea-linked tickets fall here.</li>
  <li><strong>Frontrunning and whitehat rescues of compromised wallets.</strong> Once a key is leaked, bots race the thief to move funds to safety.</li>
  <li><strong>Compromised infrastructure and admin keys.</strong> Attacks built with agentic offensive frameworks, which the thread calls "artex", are peaking here.</li>
  <li><strong>Pig butchering (sha zhu pan).</strong> Long, patient investment scams that start as a friendly or romantic relationship. The thread calls these the saddest tickets.</li>
  <li><strong>Vulnerability disclosures.</strong> Researchers still report bugs, but the thread pleads for real reports, not AI-generated slop.</li>
  <li><strong>Impersonation scams.</strong> Fake police, fake support, fake platform staff.</li>
  <li><strong>Smart contract hacks.</strong> Still on the list, though no longer the whole story.</li>
  <li><strong>Social media and Telegram account takeovers, plus DNS hijacks.</strong> Attackers use trusted accounts and domains to spread malicious links.</li>
  <li><strong>Phishing URL reports and malicious approvals.</strong> Wallet drainers fell off somewhere in Q2 2026, while seed stealers picked up the slack.</li>
  <li><strong>Rip deals.</strong> Fake investors meet a victim in person, usually at a hotel, then later use a leaked seed to steal the funds.</li>
  <li><strong>Physical attacks.</strong> Robbery and coercion. The thread's advice is simple: do not flex your wealth.</li>
</ol>

<h2>The trend across three years</h2>
<p>Putting the 2024, 2025, and 2026 reports side by side tells a clearer story than any single year.</p>
<ul>
  <li><strong>2024:</strong> 1,400+ tickets, 75+ war rooms, 150k+ phishing domains blocked, about $75 million saved. The top tickets were phishing, private key leaks, malware, social account takeovers, and smart contract hacks.</li>
  <li><strong>2025:</strong> 1,800+ tickets, 125+ war rooms, about $95 million saved. Private key and seed leaks moved to number one. Malware and RATed devices followed, with 45+ tickets linked only to NimDoor fake Zoom calls. Physical attacks entered the list.</li>
  <li><strong>2026:</strong> ~2,950 tickets, 215+ war rooms, about $400 million saved, and roughly $10 billion in losses handled across war rooms. Private keys and malware remain the top two. Compromised infrastructure and admin keys climb. Impersonation scams and physical attacks are now named categories. Q4 was flooded with agentic offensive frameworks.</li>
</ul>
<p>Ticket volume grew about 64% from 2025 to 2026 and more than doubled since 2024. War rooms grew about 72% in a year. The type of failure shifted too. In 2024, many victims were tricked into signing or approving something. By 2026, attackers increasingly bypass the signature prompt by stealing the key, infecting the laptop, or taking over the admin channel. Drainers faded, seed stealers rose, and malware kept its place near the top.</p>

<h2>Why agentic AI changes the picture</h2>
<p>The most important line in the 2026 thread is about Q4: agentic offensive frameworks were "fucking everywhere". An agentic framework lets an AI system plan and carry out multi-step tasks with less human involvement. In offence, that could mean finding targets, writing lure messages, testing payloads, and adapting in real time.</p>
<p>The report does not claim every ticket was an AI agent. It says the tooling is spreading fast. That fits the rest of 2026: bug finding is speeding up, social engineering is getting cheaper, and attackers can try many approaches at once. The counterweight is not a single product. It is basic operational security, hardware isolation, and giving AI systems as little code-execution power as possible.</p>

<h2>Hardware wallets, poisoned Homebrew, and the laptop problem</h2>
<p>pcaversaccio's advice is direct. Use a hardware wallet for anything above $50. Even Ledger, Trezor, and Coldcard have had incidents, but he argues hardware wallets are still the right default. He adds "implant-free", meaning buy a clean device from a trusted source and do not trust a pre-handled or tampered one.</p>
<p>The rest is old-fashioned discipline with new teeth:</p>
<ul>
  <li>Stop installing software on impulse.</li>
  <li>Stop running random code.</li>
  <li>Stop giving LLMs code-execution rights.</li>
  <li>Keep keys off the machine you use every day.</li>
  <li>Triple-check domains before connecting or entering anything.</li>
</ul>
<p>Why mention Binance? Because even the largest exchange reportedly got popped after an engineer downloaded a tampered Homebrew package. Homebrew is a common package manager for Mac developers. Poisoning the tools developers already trust is a supply-chain attack, and it works on sophisticated teams too.</p>

<h2>The takeaway</h2>
<p>Crypto spent years talking about smart contract audits while most users lost money to stolen keys, malware, and fake support. The SEAL 911 reports show the centre of gravity is moving even further toward the human and infrastructure layer. Smart contract hacks still happen, but they now share the list with compromised admin keys, poisoned software packages, and in-person robbery.</p>
<p>There is also a post-quantum lesson in these numbers. Before quantum computers break elliptic curve cryptography, attackers are already getting in with leaked seeds and infected laptops. A chain can be post-quantum ready and still lose everything because an engineer installed the wrong video call app. Fixes are unglamorous: hardware wallets, least privilege, software hygiene, better disclosure, and fewer secrets on daily machines.</p>
<p>SEAL 911 remains volunteer-run, with 27 people fielding roughly 10 emergencies a day by the end of 2026. The thread ends with a call to support them and a dry goodbye: see you on the other side.</p>
`
    },
    {
      id: "lean-4-web3-security-proof-layer",
      priority: "important",
      date: "2027-01-01",
      published: "2027-01-01",
      category: "Research",
      title: "Lean 4 is becoming the proof layer under Web3 security",
      summary: "Audits sample the code, fuzzing samples the inputs, and Lean 4 can prove a property for every valid input. As executable EVM, Yul, and Solidity models arrive and AI agents get better at drafting proofs, formal verification is moving from academic side quest to core audit skill.",
      sources: [
        { label: "Lean from Sir Shades · practical Lean 4 course and playground", url: "https://sir-shaedy.github.io/lean-from-sir-shades/" },
        { label: "Pashov Audit Group · Lean 4 formal verification for Ethereum smart contracts (Dec 2026)" },
        { label: "Pashov on X · @pashov", url: "https://x.com/pashov" },
        { label: "Formal Land · formal verification for Web3", url: "https://formal.land/" },
        { label: "LambdaClass · Lean 4, ZK, and cryptographic verification blog", url: "https://blog.lambdaclass.com/" }
      ],
      related: ["grego-ai-2026-wrapped"],
      body: `
<p>Something odd is happening in Web3 security. Auditors who spent years living in Solidity and Foundry are opening Lean 4 files and proving theorems about AMM curves, share pricing, and state transitions. The buzz is not another token launch. It is a quiet shift in how high-value contracts are checked.</p>
<p>The short version: audits, fuzzing, and formal verification are not rivals. They are layers of the same defence. Lean 4 is becoming the layer that turns important invariants into machine-checked facts that keep running in CI long after the audit call ends.</p>

<h2>What is Lean 4?</h2>
<p>Lean 4 is an open-source programming language and interactive theorem prover built on <strong>dependent type theory</strong>. It started at Microsoft Research under Leonardo de Moura and is now developed by the Lean FRO and a large open-source community.</p>
<p>You use it to write programs and also to state properties about those programs as <strong>theorems</strong>. Then you prove the theorems. A small trusted <strong>kernel</strong> checks every proof step by step. If the proof type-checks and does not rely on <code>sorry</code> or hidden axioms, the property holds for the model.</p>
<p>Think of the kernel as a referee who is very good at arithmetic and very bad at being charmed. It does not care how confident a proof looks. It checks each move. That is why a Lean proof is different from reading a long audit report and deciding the argument sounds plausible.</p>
<p>Lean also compiles to native code, supports metaprogramming and custom tactics, and connects to <strong>Mathlib</strong>, the huge library of formalized mathematics. It is practical for both pure math and software verification.</p>

<h2>Why security people care</h2>
<p>Traditional testing has a sampling problem. Fuzzing runs many inputs. Foundry tests run the cases a developer thought to write. Even strong SMT tools can hit bounds or timeouts. Lean proofs can cover all valid inputs using induction and reasoning about arithmetic, not just the inputs a random generator happened to try.</p>
<p>Three properties make Lean especially interesting for security work:</p>
<ul>
  <li><strong>Machine-checked proofs:</strong> the kernel checks the argument, so a proof cannot quietly skip a branch or hand-wave a rounding case.</li>
  <li><strong>Executable models:</strong> the same Lean model can run, so you can compare it against real Solidity or EVM behaviour instead of treating it as a separate document.</li>
  <li><strong>AI compatibility:</strong> coding agents are good at proposing tactics and proof steps, and the kernel rejects anything that does not check. The model can be creative; the checker is not.</li>
</ul>
<p>None of this makes audits obsolete. Manual review still catches design, economic, oracle, and integration problems that nobody thought to write a theorem about. Fuzzing is still the fastest feedback loop in CI. Halmos and similar tools still fit many workflows. The practical model is the <strong>Swiss cheese</strong> one: overlapping defences, each with holes, none expected to be perfect alone.</p>

<h2>Why the buzz exploded in late 2026</h2>
<p>Three things converged.</p>
<p>First, executable semantics for EVM, Yul, and Solidity in Lean became real. Projects such as <strong>EVMYulLean</strong>, Paradigm's <strong>solidity-lean</strong>, <strong>Clear</strong>, and <strong>Verity</strong> give researchers a path from the language of Ethereum contracts into Lean models and, eventually, closer to compiled code.</p>
<p>Second, coding agents became useful proof assistants. Writing Lean by hand is still hard, but an agent can draft routine proof steps and let the kernel check them. That changes the economics of formal verification.</p>
<p>Third, trusted voices started pushing it loudly. <strong>Pashov</strong> (@pashov) of Pashov Audit Group told security researchers to study Lean formal verification now, calling it a likely trending way to catch smart contract bugs in 2027. Pashov Audit Group followed with two practical articles in December 2026:</p>
<ul>
  <li><strong>Lean 4 Formal Verification for Ethereum Smart Contracts: What It Is and Where It Fits</strong> explains the kernel, compares Lean with audits, fuzzing, and Halmos, lays out three verification layers (clean-room Lean specs, differential Foundry CI, and deeper compiled-code bridges), and warns about circular specs, vacuous preconditions, and hidden axioms.</li>
  <li><strong>How Lean 4 Formal Verification Amplifies Smart Contract Audits</strong> shows how an auditor's insight can become a permanent machine-checked invariant that runs in CI.</li>
</ul>
<p>The practical on-ramp is getting shorter too. <strong>0xShaedyW</strong> published <a href="https://sir-shaedy.github.io/lean-from-sir-shades/" target="_blank" rel="noopener">Lean from Sir Shades</a>, a short course that walks through writing Lean functions, stating theorems, compiling proofs, and running them in a live playground.</p>

<h2>The traps: a green build is not a finished audit</h2>
<p>Lean has a strict checker, but a proof is only as good as the statement it proves. Three failure modes come up again and again:</p>
<ul>
  <li><strong>Circular specs:</strong> the specification is written by copying the implementation, so it repeats the same bug. A clean-room spec should describe what the system must do, not transcribe what the code does.</li>
  <li><strong>Vacuous preconditions:</strong> the theorem assumes an input condition so narrow that no real transaction satisfies it. The proof is true and useless.</li>
  <li><strong>Hidden axioms:</strong> a theorem depends on extra assumptions that are not actually proved. Run <code>#print axioms</code> and use tools such as <code>lean4checker</code> to audit the trust boundary.</li>
</ul>
<p>There is also a scope limit. A green Lean build proves that the model satisfies the stated theorems under the kernel's trust base. It does not automatically prove that deployed bytecode matches the model, that the economic assumptions are right, or that every external integration is safe. Those still need human judgement, traces, bytecode checks, and other tools.</p>

<h2>Who is already doing this work</h2>
<p>Lean 4 is not only a promise. Several teams are using formal verification as a main service or research line:</p>
<ul>
  <li><strong>Formal Land</strong> does formal verification for Web3 using Rocq and Lean across smart contracts, Rust, zero-knowledge circuits, and infrastructure. Their work includes Ethereum Foundation projects, Zcash Orchard circuits, Solana, Sui, and Tezos. They maintain open tooling such as Garden for ZK and Rocq tooling for Rust and Solidity.</li>
  <li><strong>LambdaClass</strong> uses Lean 4 heavily for ZK systems, cryptographic security proofs, verified optimizers such as R1CS, compiler infrastructure, and post-quantum signatures. They publish technical posts and libraries showing production-oriented formal work.</li>
  <li>Other teams active in the space include <strong>zkSecurity</strong> with the Clean framework, <strong>Nethermind</strong>'s formal verification team, <strong>QEDIT</strong>, and <strong>StarkWare</strong>, which uses Lean for prover soundness work. There are also project-specific efforts around Cardano, zkEVMs, ArkLib, Chronos Vault, and Lux Network consensus proofs.</li>
</ul>
<p>These teams prove the properties that matter most in high-stakes code: solvency and conservation invariants, cryptographic correctness, consensus safety and liveness, circuit soundness, and refinement between a high-level specification and lower-level code or bytecode.</p>

<h2>Where Lean fits best</h2>
<p>The sweet spot is <strong>core math and state-transition invariants</strong>. AMM curves, interest accrual, share pricing, rounding directions, floor functions, fee accounting, conservation of funds, access-control rules: things where one missed edge case can drain a pool or lock user funds.</p>
<p>The workflow that makes sense is not "translate every line of Solidity into Lean". It is closer to this:</p>
<ol>
  <li>Write a short, independent specification in Lean.</li>
  <li>Prove the invariant or arithmetic property you actually care about.</li>
  <li>Run differential tests against the real Foundry implementation so the model does not drift from the code.</li>
  <li>Keep the proof in CI as a permanent guard against regressions.</li>
  <li>Keep human review and fuzzing around it for the things proofs do not cover.</li>
</ol>

<h2>How to start</h2>
<p>The entry path many researchers are following:</p>
<ul>
  <li>Start in a browser with free lessons from Lean4 Academy or Natural Number Game.</li>
  <li>Read <strong>Functional Programming in Lean</strong> and learn basic tactics.</li>
  <li>Model one small DeFi invariant and prove it. Pick something simple and real, such as shares never exceed assets under a stated rounding rule.</li>
  <li>Explore the Ethereum, Yul, and Solidity Lean semantics projects and the differential CI patterns described by Pashov.</li>
  <li>Study open reports and libraries from Formal Land, LambdaClass, and the ZK verification community.</li>
</ul>
<p>For a guided starting point, <a href="https://sir-shaedy.github.io/lean-from-sir-shades/" target="_blank" rel="noopener">Lean from Sir Shades</a> is a short practical course with a live playground that goes from basic Lean files to functions, theorems, and compiled proofs.</p>
<p>Lean 4 will not replace auditors. It will make the strongest auditors harder to fool. And as AI systems get faster at finding bugs and drafting code, a kernel that can check what was actually proved becomes more valuable, not less. If 2027 goes the way the early signal suggests, "can you read a Lean proof?" will sit next to "can you read Solidity?" on more security job descriptions.</p>
`
    },
    {
      id: "ethereum-0x00-validator-retirement",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "PQC Updates",
      title: "Ethereum's 0x00 validators have a deadline. Miss it and your ETH is stuck",
      summary: "The Ethereum Foundation says legacy 0x00 withdrawal credentials are being phased out. From Heze, new 0x00 deposits will be skipped and the ETH stuck in the deposit contract. Existing 0x00 validators need to convert to 0x01 or 0x02 before Izar or risk permanently locked stake.",
      sources: [
        { label: "Ethereum Foundation · 0x00 Validators Are Going Away, Starting with Heze (31 Dec 2026)", url: "https://blog.ethereum.org/2026/12/31/disallow-new-0x00-validators" },
        { label: "EIP-8365 · Disallow new 0x00 validators", url: "https://eips.ethereum.org/EIPS/eip-8365" },
        { label: "Ethereum Magicians · EIP-8365 discussion", url: "https://ethereum-magicians.org/t/eip-8365-bls-withdrawal-credential-retirement/29284" }
      ],
      body: `
<p>Ethereum is cleaning out its oldest validator format before post-quantum cryptography arrives. On 31 December 2026, the Ethereum Foundation published a protocol announcement that starts the formal retirement of <strong>0x00 withdrawal credentials</strong>, the original credential type from the Beacon Chain launch in 2020.</p>
<p>Most validators left 0x00 behind years ago. But roughly <strong>8,509 active validators</strong> still use it, holding around <strong>317,300 ETH</strong> as of 10 December 2026. The Foundation is giving operators a long warning. Waiting too long now carries a very real risk of permanently locked stake.</p>

<h2>The short version</h2>
<ul>
  <li><strong>At Heze</strong>, the next consensus-layer upgrade expected in early 2027, new deposits that would create a 0x00 validator will be skipped. The ETH from those deposits stays stuck in the deposit contract and cannot be recovered.</li>
  <li><strong>Existing 0x00 validators</strong> are not changed by Heze itself. They keep validating, earning rewards, and receiving top-ups.</li>
  <li><strong>Before Izar</strong>, the consensus-layer fork after Heze, remaining 0x00 validators need to convert to 0x01 or 0x02 credentials.</li>
  <li><strong>At Izar</strong>, the old BLS-to-execution conversion path is expected to be removed, remaining 0x00 validators are expected to be exited, and their ETH would be locked on the beacon chain with no guaranteed recovery route.</li>
</ul>
<p>If you simply hold ETH, use a liquid staking token, or stake through a custodian, this is mostly their job to handle. If you run validators or prepare deposit data yourself, read on.</p>

<h2>What withdrawal credentials are</h2>
<p>Every Ethereum validator has <strong>withdrawal credentials</strong>. They decide where the staked ETH and rewards can go when they leave the validator. The first byte of the credential is the type.</p>
<ul>
  <li><strong>0x00:</strong> the original format from 2020. It is controlled by a BLS withdrawal key and has no execution-layer address attached. Funds cannot be withdrawn until the credential is converted.</li>
  <li><strong>0x01:</strong> introduced with Shapella in April 2023. It points to an execution address and allows automatic sweeping of balance above 32 ETH.</li>
  <li><strong>0x02:</strong> compounding credentials introduced with Pectra. It also uses an execution address, but supports higher effective balances, up to 2,048 ETH, and compounds rewards.</li>
</ul>
<p>After Shapella, the 0x00 validator count fell from around 600,000 to roughly 8,509. Migration then slowed to a few dozen conversions a month. Several hundred remaining validators have not attested in more than six months, which suggests some operators may have already lost their keys.</p>
<p>You can check a validator's credentials on explorers such as beaconcha.in or by querying a beacon node. The Ethereum documentation on withdrawal credentials is on ethereum.org.</p>

<h2>What changes at Heze: EIP-8365</h2>
<p>The rule is formalized in <a href="https://eips.ethereum.org/EIPS/eip-8365" target="_blank" rel="noopener">EIP-8365</a>, scheduled for Heze on All Core Devs Consensus call #193 on 10 December 2026. Mainnet activation is expected in early 2027, with the exact date to be announced. Testnet dates will come separately.</p>
<p>From Heze onward:</p>
<ul>
  <li>Deposits that would create a new validator with 0x00 credentials are skipped on the consensus layer.</li>
  <li>The ETH from such a deposit remains permanently in the deposit contract and cannot be recovered.</li>
  <li>This applies even to 0x00 deposits already sitting in the pending queue if they are processed after activation.</li>
  <li>Existing 0x00 validators are unaffected. They continue validating, earning rewards, and accepting top-ups.</li>
  <li>Top-ups to existing validators of any credential type continue to work normally.</li>
  <li>The execution-layer deposit contract still accepts 0x00 transactions. The filtering happens later at the consensus layer, so a transaction that looks accepted can still produce a stuck deposit.</li>
</ul>
<p>That last point is the sharp edge. The deposit contract does not know about the new consensus rule. Sending a 0x00 deposit is like mailing a cheque to a building that has already stopped accepting that account. The cheque arrives at the contract, but nobody can cash it.</p>

<h2>Why this is a post-quantum cleanup</h2>
<p>Ethereum wants to move away from BLS signatures and toward post-quantum signature schemes. Converting out of 0x00 today requires a BLS signature from the withdrawal key. Once quantum computers are powerful enough to forge BLS signatures, that proof of ownership stops being trustworthy.</p>
<p>So 0x00 has to go before the wider post-quantum migration can be done cleanly. The old format is a legacy door that cannot be re-keyed for the new lock.</p>

<h2>What happens at Izar</h2>
<p>Izar is the consensus-layer fork after Heze. It is expected to begin the shift to post-quantum keys, with <strong>PQ Orbit</strong> selected as a key design element for limiting simultaneous voters because post-quantum signatures are larger.</p>
<p>Under that design, validators register their post-quantum keys from their withdrawal address. A 0x00 validator has no execution-layer address, so it cannot perform that registration. The BLS-to-execution conversion operation is expected to be removed at Izar, and any validator still on 0x00 is expected to be exited. Its ETH stays on the beacon chain with no guaranteed way to withdraw it.</p>
<p>Some core developers have noted that the exact handling of leftover 0x00 validators at Izar is not fully finalized in every detail. The Foundation is direct about the practical takeaway: do not count on a future rescue mechanism. Ways to recover stake might appear later, but there is no guaranteed timeline.</p>

<h2>What operators should do</h2>
<p>If you run an existing 0x00 validator, convert to 0x01 as soon as possible through a BLS-to-execution change signed with the withdrawal key or mnemonic. This attaches a permanent execution address that you control. Instructions are on the Staking Launchpad withdrawals page.</p>
<p>After that, you can optionally move to 0x02 compounding credentials with a consolidation request from that execution address. The conversion address cannot be changed later, so choose it carefully. If a client or staking provider holds your withdrawal key, contact them promptly.</p>
<p>If you are making a new deposit:</p>
<ul>
  <li>Always use 0x01 or 0x02 credentials.</li>
  <li>The Staking Launchpad already rejects 0x00 deposit data, but double-check the <code>withdrawal_credentials</code> field in any deposit JSON before submitting.</li>
  <li>Regenerate and discard old, unused 0x00 deposit files so nobody submits them by mistake later.</li>
</ul>

<h2>Edge cases that can still bite</h2>
<ul>
  <li><strong>Lost withdrawal keys:</strong> the validator can keep running until Izar or a forced exit, but conversion and withdrawal become impossible. That risk exists today and gets more expensive with every delay.</li>
  <li><strong>Queued deposits:</strong> a 0x00 deposit submitted before Heze can still be lost if the consensus layer processes it after activation.</li>
  <li><strong>Top-ups:</strong> safe for existing 0x00 validators, but the added ETH shares the same lock-up risk if conversion does not happen before Izar.</li>
  <li><strong>Stale tooling:</strong> old scripts or saved deposit files can silently generate 0x00 data. Check what your tooling outputs, not what it says it supports.</li>
</ul>

<h2>The takeaway</h2>
<p>The amount of ETH still on 0x00 is a small share of the network, but it is a large amount for the people who hold it. The fix is simple and one-way: convert to 0x01 now, optionally move to 0x02, and confirm the execution address before signing.</p>
<p>Ethereum's post-quantum transition is not only about new signature schemes. It also means removing old formats that cannot survive the handover. 0x00 is the first big piece of legacy plumbing to go.</p>
`
    },
    {
      id: "uncensored-llm-open-model-scene",
      priority: "standard",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "X Updates",
      title: "There is no 'best uncensored LLM'. There is what your hardware can run",
      summary: "A casual question from Charly Wargnier turned into a snapshot of the late-2026 open-model scene: abliterated Qwen4 builds, GLM-5.3 Flash variants, DeepSeek V4.1 Flash uncensored models, and a widening split between local and API use.",
      sources: [
        { label: "X thread by @DataChaz · best uncensored LLM right now? (31 Dec 2026)" },
        { label: "Qwen4-35B-A3B-OBLITERATED-MTP-GGUF on Hugging Face", url: "https://huggingface.co/sunkencity/Qwen4-35B-A3B-OBLITERATED-MTP-GGUF" },
        { label: "Spellbreak open-weight model collections", url: "https://spellbreak.ai" }
      ],
      body: `
<p>On 31 December 2026, <strong>Charly Wargnier</strong> (@DataChaz) asked a short question on X: "best uncensored LLM right now? asking for a friend." Within about a day it had roughly 107 likes, 4 reposts, 97 bookmarks, 43 replies, and over 32,000 views. The post was casual. The reply thread was a surprisingly useful map of where open-weight models stood at the start of 2027.</p>
<p>Wargnier is an open-source advocate and former Snowflake and Streamlit data scientist with close to 186,000 followers. He has spent years promoting practical AI tools and local, private setups, including the open-source <code>all-uncensored-ai</code> project for picking models that fit a user's hardware. When someone with that track record asks a low-effort question, the replies become a community poll. Nobody needed to crown a winner. The crowd did it by arguing.</p>

<h2>What "uncensored" means here</h2>
<p>In the local open-weight scene, "uncensored" usually means a model with fewer hard refusals. It does not mean the model has no guardrails, and it does not guarantee factual accuracy. Most of these builds come from one of two methods:</p>
<ul>
  <li><strong>Abliteration:</strong> editing the weights to weaken directions associated with refusal behaviour. Good abliteration aims to leave reasoning and coding ability intact.</li>
  <li><strong>Fine-tuning:</strong> retraining on data that discourages refusals while trying to preserve general capability. Community collections and API "house" builds often take this route.</li>
</ul>
<p>Both are a trade-off. Removing refusal behaviour can change model personality, reduce reliability on safety-sensitive tasks, and sometimes dent reasoning or instruction following. That is why the useful question is not only "how many refusals?" but "what still works after the refusals are reduced?"</p>

<h2>What the replies recommended</h2>
<p>The thread mixed serious answers, project promotion, and jokes. Three concrete recommendations stood out.</p>

<h3>1. Qwen4-35B-A3B-OBLITERATED-MTP-GGUF</h3>
<p>A reply from @sunkencity999 highlighted a community build of Qwen4-35B-A3B with 25,000+ downloads. The pitch: "zero refusals," a restored multi-token prediction (MTP) head for faster speculative decoding, and a vision adapter.</p>
<p>The model card describes an abliterated version of the Qwen4-35B-A3B MoE model with the official MTP head re-integrated. MTP lets the model draft several tokens ahead so decoding can move faster, especially on code. The repo ships Q8_0 and Q4_K_M GGUF files and reports better draft acceptance rates on Python generation. It is a good example of why local releases are getting more practical. A 35B-total mixture-of-experts model with about 3B active parameters is designed to run faster than a dense model of the same size, and GGUF quantization brings it closer to consumer hardware.</p>

<h3>2. Spellbreak collections</h3>
<p>Later replies pointed to <strong>Spellbreak</strong>, a family of uncensored open-weight releases focused on keeping reasoning, voice, and low hallucination while cutting refusals. The collections cover models such as Qwen4-35B-A3B, Gemma variants, and others, with files in GGUF, MLX, FP8, and NVFP4 formats.</p>
<p>Spellbreak emphasises held-out evaluations such as ReasonParity and VoiceParity, and reports very low refusal rates on its own benchmarks compared with the base models. Those numbers are worth reading carefully, because "held-out" still means a benchmark the project chose. Still, the project reflects a maturing trend: less ad hoc abliteration, more repeatable release pipelines with evaluation claims attached. The collections live under the Spellbreak organisation on Hugging Face and at spellbreak.ai.</p>

<h3>3. Huihui-GLM-5.3-Flash-abliterated-GGUF</h3>
<p>One reply recommended this build for multi-GPU setups, for example two RTX 6000 Pro cards, citing strong coding and decision-making performance. It is an abliterated version of Z.ai's GLM-5.3 Flash, a roughly 320B-total model with about 18B active parameters, a 1M-token context window, and multimodal support.</p>
<p>Huihui-style abliterations typically edit only selected layers or refusal-related directions rather than stripping behaviour everywhere. Multiple quantizations exist, but high-quality quants need substantial memory. This is the other end of the local market: not a laptop model, but a serious workstation or multi-GPU build with an API-sized context window.</p>

<p>The rest of the replies were less actionable. Some joked with answers like "IBM Bob," others pointed at various Gemma "Heretic" or uncensored variants, and several asked what hardware the poster actually had. That last question is the real one.</p>

<h2>The wider landscape in early January 2027</h2>
<p>The thread did not happen in a vacuum. Several leaderboards and provider catalogs, including OpenUncensored, uncensoredllm.ai, modelgrep, and Overchat-style refusal tests, were tracking the same families. A few patterns repeated across them:</p>
<ul>
  <li><strong>DeepSeek V4.1 Flash Uncensored and RSI variants</strong> were frequently ranked near the top for the combination of low refusal rates, retained intelligence and coding ability, speed, and cost. Blended prices on some hosts were often well under $1 to $2 per million tokens.</li>
  <li><strong>GLM-5.3 and GLM-5.3 Flash uncensored or abliterated builds</strong> were popular for 1M-token context, multimodal support, and strong performance per dollar. Some API providers reported them among their highest-volume uncensored models.</li>
  <li><strong>Qwen4-series abliterations, especially 35B-A3B, plus Gemma and Spellbreak variants</strong> were the go-to local choices. Efficient MoE designs and good GGUF and MLX quants let them fit on 24 to 64 GB machines if quantized sensibly.</li>
</ul>
<p>The methods are now standard: directional abliteration, targeted fine-tunes, and hosted house builds. The leaderboards vary because they measure different things. Some focus on refusal rates on sensitive or dual-use prompts. Others add retained knowledge, reasoning, agentic reliability, speed, and price. Results depend heavily on the exact prompts and the provider serving the model. Still, DeepSeek Flash and GLM Flash lines repeatedly showed up as strong all-rounders for users who want fewer hard refusals without giving up too much benchmark performance.</p>

<h2>Why people want these models</h2>
<p>The demand is easy to understand:</p>
<ul>
  <li><strong>Local and private inference:</strong> keeping data on your own machine, working offline, and avoiding per-token costs.</li>
  <li><strong>Creative and unrestricted writing:</strong> fiction, roleplay, and other tasks where default model tuning often gets in the way.</li>
  <li><strong>Agent workflows:</strong> long-running automation where unexpected refusals can break a chain of tasks.</li>
  <li><strong>Research and testing:</strong> studying how alignment changes model behaviour, including its failure modes.</li>
</ul>
<p>Hardware is still the practical filter. High-quality larger models favour multi-GPU rigs or high-RAM Apple Silicon machines. Smaller abliterated Qwen and Gemma builds, or an API route, lower the barrier. That is why "best" has no single answer. The right model depends on VRAM or RAM, whether local control matters more than convenience, and how much refusal reduction is worth relative to coding and reasoning quality.</p>

<h2>What to watch, and what to be careful about</h2>
<p>Community model cards and leaderboards are useful signals, not independent proof. Download counts can be inflated by curiosity. "Zero refusals" is a claim about a test set, not a universal property. Quantization changes output quality. And removing refusal behaviour can raise legal, ethical, and safety risks depending on how the model is used and where it is deployed.</p>
<p>For anyone choosing a model, the practical method is boring and effective: test on your own tasks, check the licence, verify who produced the weights, and compare against the base model. Also expect the landscape to move within weeks. The end-of-2026 snapshot already shows a mature, fast-moving open-weight ecosystem where abliteration and targeted fine-tuning are normal production methods rather than one-off experiments.</p>
<p>The short answer from the thread: there is no single best uncensored LLM. There is a shortlist, a hardware constraint, and a trade-off between freedom, quality, and trust.</p>
`
    },
    {
      id: "bitcoin-pq-bips-p521-debate",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "PQC Updates",
      title: "Bitcoin's post-quantum plans are out. The fight is over moving twice",
      summary: "Three draft Bitcoin post-quantum BIPs landed for public review, and a new NIST/NSA advisory has reopened a sharp argument: add a bigger elliptic curve like P-521 as a stopgap, or skip straight to hash-based post-quantum signatures? Adam Back, Pius the Banker, and Ricardo Pérez-Marco are making very different bets.",
      sources: [
        { label: "Adam Back (@adam3us) on the NIST/NSA advisory and 521r1 + SHRINCS" },
        { label: "Pius the Banker (@PiusSprenger) on P-521, NIST curves, and going straight to hash" },
        { label: "Ricardo Pérez-Marco (@rperezmarco) on the NSA advisory and secp256k1" },
        { label: "Matthew Sigel (@matthew_sigel) on the three draft Bitcoin PQ BIPs" },
        { label: "Bitcoin BIPs repository", url: "https://github.com/bitcoin/bips" },
        { label: "Dual_EC_DRBG background", url: "https://en.wikipedia.org/wiki/Dual_EC_DRBG" }
      ],
      body: `
<p>Bitcoin's post-quantum planning just moved from conference panels to public code review. According to <strong>Matthew Sigel</strong>, three draft Bitcoin Improvement Proposals for a quantum-resistant upgrade were published on GitHub for public review, a month ahead of schedule, with developers working through the holidays to get them out.</p>
<p>At almost the same moment, a NIST/NSA advisory started circulating and the reply threads turned into a three-way fight: should Bitcoin add a bigger classical elliptic curve such as NIST P-521 as a bridge, should it skip elliptic curves entirely and go straight to hash-based post-quantum signatures, or is the advisory itself being read wrong?</p>
<p>Three voices capture the split. <strong>Adam Back</strong> (@adam3us) argues for the conservative engineering hedge: buy as much classical margin as possible, then add a post-quantum backstop. <strong>Pius the Banker</strong> (@PiusSprenger) argues that moving Bitcoin to a bigger NIST curve before moving it to hashes means moving twice. <strong>Ricardo Pérez-Marco</strong> (@rperezmarco) goes further and says the NSA wording is manipulation, not a mathematical verdict on Bitcoin's curve.</p>

<h2>Why Dual_EC_DRBG is back in the conversation</h2>
<p>You cannot understand the reaction to any NIST/NSA cryptography advisory without the 2006 random-number generator <strong>Dual_EC_DRBG</strong>.</p>
<p>It was a NIST standard for a cryptographically secure random-bit generator, pushed heavily by the NSA. Its elliptic-curve design included points P and Q. Research by Dan Shumow and Nils Ferguson in 2007 showed that whoever chose those points could hold a secret that lets them predict future outputs after roughly 32 bytes. Later, documents released by Edward Snowden indicated the weakness was deliberate, and NIST withdrew the standard in 2014.</p>
<p>That history does not prove anything about Bitcoin's curve, secp256k1. It does explain why a line from a new NSA advisory can make cryptographers reach for their tinfoil and their textbooks at the same time. The question is not only "what does the math say?" It is also "who chose the parameters, and what incentive do they have to tell us the truth?"</p>

<h2>What the NIST/NSA advisory says, through Adam Back's lens</h2>
<p>Adam Back reads the advisory from an applied-cryptography perspective. His summary:</p>
<ul>
  <li><strong>Do not expand use of deprecated or low-margin algorithms.</strong> Aim for at least 128 bits of security margin. The extra margin is deliberately overkill; it buys time to migrate if a partial algorithmic weakness appears.</li>
  <li><strong>The NSA deprecated 256-bit elliptic curves in 2015</strong> and has been pushing post-quantum standards for years: ML-DSA, FN-DSA, ML-KEM, and SLH-DSA. The new advisory is still pushing PQ, but it gives more nuance for cases where moving immediately is inconvenient.</li>
  <li><strong>For Bitcoin, the conservative route matches CNSA 2.0 thinking:</strong> use XMSS, or lattice schemes that he considers riskier algorithmically. In this framing, stateful SHRINCS is effectively XMSS-like, while stateless SHRINCS is effectively SLH-DSA.</li>
  <li><strong>Weil pairing is flagged as risky.</strong> Applied cryptographers have treated pairing-based constructions with care since 2001. Adam points at Ethereum's BN254 and BLS12-381 and at SNARK systems built on pairing assumptions as examples of that risk being waved away.</li>
  <li><strong>Smaller prime-field discrete logarithms are risky at low key sizes.</strong> The 1999 Logjam work already treated 512-bit prime fields as a real-time risk and 1024-bit as expensive but risky. Conservative crypto has recommended 3072-bit prime fields for roughly 128-bit security for 25 years.</li>
  <li><strong>384-bit elliptic curves still look acceptable for non-PQ use</strong> under a 128-bit margin reading, and probably 3072-bit RSA and bigger too. NIST did not deprecate 256-bit TLS site certificates in the same way it has pushed agencies off smaller curves; Google is dropping 256-bit CA trust anchors in March 2027, but trust anchors play a different role.</li>
</ul>
<p>Back then does something unusual for a public argument: he labels his own speculation as speculation. Maybe the shortened upgrade timeline reflects an undisclosed incremental algebraic improvement against prime-field or elliptic-curve discrete logs, not just the quantum push. If so, he reasons it is likely less severe than 2^85 on 256-bit curves, but still enough to fail the "128-bit margin everywhere" rule. Koblitz curves, including Bitcoin's secp256k1, have a simpler algebraic structure that may make them slightly more exposed to such progress, not less.</p>
<p>His conclusion is a layered bet. P-521 has an enormous classical security margin, around 260 bits in theory, or about 173 bits even under an n/3 attack. Pay the extra roughly 17 virtual bytes and use 521r1 now. Add a SHRINCS backstop as the post-quantum plan. Build a tripwire mechanism, and actually use it if it triggers, so you are not stuck without key access when you need to move. For high-value, long-term cold storage, he wants something that stays safe if buried in a hole for a decade: tripwire plus 521r1 plus SHRINCS.</p>

<h2>The counter-argument: why move twice?</h2>
<p>Pius the Banker's reply is shorter and sharper. A proposal attributed to Waystone would add P-521 as "stronger cryptography." His response: P-521 is still an elliptic curve, just a bigger one. Why spend years and transaction fees moving Bitcoin to another NIST curve when the end goal is post-quantum security?</p>
<p>His alternative is blunt: go straight to hash. Hash-based signatures are not new and do not rely on elliptic-curve discrete logs. They are also not free. Signatures are much larger than Bitcoin's current Schnorr signatures, which means more witness bytes, higher fees, and different trade-offs between stateful schemes such as XMSS, which need careful key-state management, and stateless schemes such as SLH-DSA or SHRINCS stateless, which avoid state but cost more space.</p>
<p>That is the real argument behind "moving twice." A P-521 stopgap might be cheap per transaction by elliptic-curve standards, but it is not free operationally. Every migration asks users, exchanges, wallets, and custodians to change address formats, signing code, and recovery procedures. Doing that twice has a cost. Supporters of the stopgap answer that a second move is still better than being caught by a faster-than-expected break in the first one.</p>

<h2>The trust objection</h2>
<p>Ricardo Pérez-Marco does not accept the advisory's framing. He focuses on the sentence that separates NIST's preferred curves from the rest: roughly, prime-field elliptic-curve cryptography other than P-384 or P-521, including P-256 and Ed25519, is treated differently.</p>
<p>His point is mathematical: there is nothing uniquely special about P-384 and P-521 among all elliptic curves except that NIST recommends them. He reads the wording as another case of the NSA pushing its own preferred parameters, and he goes so far as to call the communication manipulation. His conclusion for Bitcoin is that secp256k1 is not directly implicated. If the NSA had a practical break against secp256k1, he argues, they would exploit it rather than warn users away from it.</p>
<p>That is a useful adversarial instinct, but it is not a proof of safety. The same logic cuts both ways: an advisory that excludes secp256k1 tells you what NIST is willing to say publicly, not what any intelligence agency knows privately. Adam Back treats that uncertainty as a reason to increase margin; Pérez-Marco treats it as a reason to distrust the recommendation itself. Both are reasoning under the same fog.</p>

<h2>What is actually being proposed</h2>
<p>The three draft BIPs are the concrete news. They put a post-quantum migration path into a format Bitcoin developers can review, critique, and test. The public argument around them comes down to a choice of route:</p>
<ul>
  <li><strong>Bridge first:</strong> move to a larger elliptic curve such as P-521 for a much bigger classical security margin, while preparing a post-quantum signature transition. Hedge against algorithmic surprises before the quantum clock runs out.</li>
  <li><strong>Go direct:</strong> skip the intermediate curve and move to hash-based post-quantum signatures. Fewer migrations, less long-term reliance on elliptic curves, but larger transactions and a more disruptive switch.</li>
  <li><strong>Hybrid:</strong> use both for high-value or long-lived holdings, and tier the approach by value and risk tolerance. Adam Back's "521r1 plus SHRINCS, plus a tripwire" is the loudest version of this camp.</li>
</ul>
<p>Nothing in this debate is a public announcement that secp256k1 is broken. The disagreement is about how much margin to buy, how much trust to place in NIST curve design, how expensive two migrations would be, and whether hash-based signatures are ready for Bitcoin-scale use today.</p>

<h2>The bottom line</h2>
<p>For years, Bitcoin's quantum conversation was theoretical: what if a large quantum computer arrives? The draft BIPs turn that into engineering review. The NIST/NSA advisory turns it into a trust fight with a 20-year history behind it.</p>
<p>The safest summary is not "Bitcoin is broken" or "NIST says secp256k1 is fine." It is that three camps now agree on the destination, post-quantum signatures, and disagree on whether to take the direct route or buy a classical safety margin on the way. The answer will shape Bitcoin's wallets, fees, and cold-storage advice for the next decade.</p>
`
    },
    {
      id: "arsen-web3-security-system-2027",
      priority: "standard",
      date: "2027-01-01",
      published: "2027-01-01",
      category: "Research",
      title: "Audits are only the start: inside a $120k bug hunter's 2027 security loop",
      summary: "Bug hunter and security engineer Arsen argues an audit is where security starts, not where it ends. His 2027 system wraps custom AI review, invariant-driven fuzzing, operational security, and simpler design into one continuous loop around every change.",
      sources: [
        { label: "Arsen (@arsen_bt) · How I Secure a Web3 Protocol in 2027 (X)", url: "https://x.com/arsen_bt/status/2137940732568883604" }
      ],
      body: `
<p><strong>Arsen</strong> (@arsen_bt) is a blockchain security engineer and full-time bug hunter. He says he has earned over $120,000 hunting bugs, audited more than 100 smart contracts across six ecosystems, and now works full time in security. This is his guest essay on how he secures a Web3 protocol in 2027.</p>

<p>I have made $120K+ hunting bugs in Web3. For my first couple of years, I still had no real system for keeping a whole protocol safe.</p>
<p>Maybe you are shipping new code every week, relying on an audit report from two months ago, and hoping nothing broke since then. I have audited 100+ smart contracts across six ecosystems, and today I work as a full-time security engineer. This is how I actually secure a Web3 project in 2027.</p>

<h2>An audit is where security starts. The system keeps it safe after.</h2>
<p>When I started in Web3 security, it was pure grind. Eighty hours a week reading codebases, studying vulnerabilities, and figuring out where systems break. Eventually I got good at contests and started finding unique bugs.</p>
<p>Finding bugs in a contest is great. Still, I had zero idea how a live project stays safe months after the audit. Today I secure the full stack: smart contracts, fuzzing, AI workflows, keys, developer machines, phishing, and malware. Security is an ongoing process inside the project.</p>

<h2>It always starts with the smart contracts</h2>
<p>You still need a solid audit. That is the base.</p>
<p>The problem is simple: an audit only checks the code as it looked that week. Two weeks later someone ships a new feature, edits one function, and breaks an assumption the audit depended on. Who catches that? Nobody, unless you review every single pull request before it merges.</p>
<p>So I start by analysing the smart contracts. I write down the invariants, the threat model, the trust assumptions, and the trust boundaries. Based on that analysis, I set up the AI skills that continuously review every PR.</p>

<h2>Build AI workflows around your actual codebase</h2>
<p>Everyone throws random prompts at AI and expects critical bugs. That is weak.</p>
<p>A generic prompt has no idea how your protocol moves money or what breaks your accounting. So I build custom AI setups directly for the project's architecture: dedicated skills, dedicated workflows, different models, and continuous review on every feature.</p>
<p>This only works if someone who really knows the codebase builds and maintains it. You have to know what to aim AI at. Otherwise it is just noise.</p>

<h2>Run fuzzing at scale</h2>
<p>Fuzzing is weird right now. It is undervalued and overhyped at the same time.</p>
<p>People turn on a fuzzer and think they are covered. No. Fuzzing lives or dies on your invariants, the rules that must always stay true in the protocol. If you write weak invariants, you mess up the whole thing. The fuzzer runs millions of calls, sees zero errors, and gives you fake confidence while the real bug sits right there.</p>
<p>Every new feature gets new invariants, and you run the whole suite at scale on every change.</p>

<h2>Look outside the code</h2>
<p>Assume everything can get hacked. State, assets, assumptions, people.</p>
<p>Your smart contracts can be 100% clean and you still lose everything if one developer runs malware and loses the admin key or a keeper. It happens. No one is immune.</p>
<p>So map your real threats, and check where your daily operations are exposed to malware and social engineering.</p>

<h2>Keep the design simple</h2>
<p>The more complex a protocol gets, the easier it is to break. Every extra integration is another surface for a bug.</p>
<p>Bring security engineers in while you are still designing the feature, before any code is written. Ask why it is built this way. Ask if there is a simpler way. And when security tells you the design is risky, actually change the design.</p>
<p>Security as one loop. Every new feature goes through the same loop. Security in 2027 is an ongoing loop inside the project. Smart contracts are the base, and everything else runs on top of every single change.</p>
<p class="wire-note"><em>Arsen is running a free live workshop, “Build Your Web3 Security System in the era of AI,” on Wednesday, 13 January at 17:00 CET. It is 90 minutes and covers his four-step system. <a href="https://x.com/arsen_bt/status/2137940732568883604" target="_blank" rel="noopener">Details and registration are in his X post</a>.</em></p>
`
    },
    {
      id: "anthropic-privacy-apology-rahul-patil",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "X Updates",
      title: "Anthropic apologized for privacy mistakes. Users are not buying it yet",
      summary: "Rahul Patil, who leads engineering at Anthropic, posted a New Year's Eve apology after two privacy incidents in one week. He promised privacy principles, vendor and data-collection audits, and more staffing. The replies focused on broken trust, inconsistent enforcement, and why employees are carrying the blame.",
      sources: [
        { label: "Anthropic (@AnthropicAI) · Rahul Patil statement on X (31 Dec 2026)", url: "https://x.com/AnthropicAI/status/2138823724597948788" },
        { label: "Victor (@vikktorrrre) · reply on X about leadership and accountability", url: "https://x.com/vikktorrrre/status/2138898271292580204" },
        { label: "Related Wire coverage: the Umber Finch Claude Desktop scanner story", url: "https://sir-shaedy.github.io/sage-updates/share/anthropic-umber-finch-scanner/" }
      ],
      related: ["anthropic-umber-finch-scanner", "taelin-anthropic-100k-refund-dispute", "grok-5-beta-ultra-waitlist"],
      body: `
<p>On New Year's Eve 2026, <strong>Rahul Patil</strong>, who leads engineering at Anthropic, posted an apology on X about the company's privacy and anti-fraud systems. He said the team had gone deep into the questions over the past few days, found mistakes, and that he felt them deeply as head of engineering. He also admitted the company was too slow to communicate: two privacy incidents had been disclosed in the past week, and many users read about them elsewhere before hearing from Anthropic directly.</p>
<p>Patil framed the issue around trust. His stated mission is for Claude to be the most dependable AI, and he said Anthropic did not meet that bar on privacy. He called it a weird day for the post, since it was New Year's Eve, but wanted to share it while it was still 2026 somewhere.</p>

<h2>What Anthropic is promising</h2>
<p>Patil listed five commitments for the days and weeks ahead:</p>
<ul>
  <li><strong>Publish privacy principles:</strong> a public set of operating rules that users can hold the company to. He said they might start small and grow.</li>
  <li><strong>Audit vendor relationships:</strong> review every third-party relationship and report any findings.</li>
  <li><strong>Audit internal data collection:</strong> examine what Anthropic collects, remove anything it does not need, and be transparent with users about what it needs and how it collects it.</li>
  <li><strong>Increase staffing and infrastructure:</strong> invest more in privacy and related systems so the company does not run into this class of problem again.</li>
  <li><strong>Own the process publicly:</strong> the promise is to report findings rather than only respond after being caught.</li>
</ul>
<p>The statement is an acknowledgment and a plan, not a technical postmortem. It does not identify the two incidents, explain exactly what data was involved, say how many users were affected, or give deadlines for the audits. Those details will decide whether the commitments become real fixes or stay corporate language.</p>

<h2>What were the two incidents?</h2>
<p>Patil refers to two privacy incidents disclosed in the past week without naming them in the post. This Wire has already covered one of the threads in that window: the <a href="https://sir-shaedy.github.io/sage-updates/#/wire/anthropic-umber-finch-scanner">Umber Finch story</a>, where a December 27 teardown claimed Claude Desktop's Windows app runs a device-inspection module and a December 31 post shared a federal class action lawsuit over it.</p>
<p>That does not mean the two incidents are identical, or that all claims in either case are proven. It does explain why the apology landed in the middle of an active argument about what Claude Desktop and Anthropic's anti-fraud systems are doing on user machines, and what users actually agreed to.</p>

<h2>Why the replies turned hostile</h2>
<p>The response on X was not a wave of forgiveness. Several themes repeated across the replies.</p>

<h3>"Either you did not know, or you only apologized because you were caught"</h3>
<p>CJ (@DigitalNomad66) wrote that their entire company had banned Claude and that the two possible explanations were both deal breakers: either Anthropic was not monitoring its own agents and they built this without leadership's knowledge, or the company built it intentionally and was only apologizing after being exposed. That is the core accountability problem with a corporate apology. If the behavior was unknown internally, oversight failed. If it was known, the apology is a reaction to public pressure.</p>

<h3>The apology came from an engineer, not the CEO</h3>
<p>One reply from @vikktorrrre pointed out that Dario Amodei has time to write lengthy essays about pacing AI development, but when it comes to problems affecting users, employees such as Addy and Rahul are the ones apologizing. The criticism was blunt: these are collective company decisions, so why are employees carrying the public blame, and how can users trust the company on bigger questions if leadership does not front the responsibility?</p>
<p>This is a fair governance question even if the engineering lead is genuinely the right person to explain technical systems. A privacy failure is not only an engineering bug. It is a product, legal, and executive decision about what data to collect and how to disclose it.</p>

<h3>Trust was already thin</h3>
<p>Niloofar (@niloofar_mire) resurfaced an October 2024 thread analysing Anthropic's privacy and data policy. Her complaint then was that the wording made users appear to knowingly consent to data collection, including feedback signals such as thumbs up and thumbs down, in ways that felt deceptive. Whether or not every claim in that older thread holds up today, the fact that users immediately reached for it shows that this apology did not arrive in a vacuum. It landed on top of years of suspicion about where the boundaries are.</p>
<p>@cirnosad put the accusation more directly, saying the company should stop describing monitoring systems as "anti-fraud" and calling the framing spyware. Others complained about arbitrary account bans, including @peach2k2, who asked how users are supposed to feel safe and supported while being banned for reasons they do not understand. Adam (@adamcohenhillel) called the post "dystopian af".</p>

<h3>The venue and timing became part of the story</h3>
<p>Bob (@bobjones) noted that Patil had posted the same message on LinkedIn before X. @Teknium joked about how the post ended up on the Anthropic account. Community Notes were also active on the thread, according to @SilverDegen. The medium and messenger became part of the critique: a New Year's Eve statement from engineering, slower than users wanted and posted in multiple places, felt like reputation management rather than a direct answer.</p>

<h2>What "anti-fraud" means in this argument</h2>
<p>Anthropic's framing is that it needs systems to detect fraud, abuse, and automated misuse. That is a legitimate need for any service with significant compute costs and abuse risk. The problem is how far those systems reach, what data they collect, whether users understand it, and whether third-party vendors are involved.</p>
<p>Security teams often call this monitoring. Privacy advocates call the same behavior tracking or spyware when it runs outside the scope users expected. Both labels can describe the same code. The difference is transparency, consent, data minimization, and whether the tools are limited to the stated purpose.</p>
<p>Patil's promise to audit vendor relationships is especially important because third-party tooling expands the attack surface and the privacy surface at the same time. A company can have strict internal rules and still leak data through a vendor, an analytics tool, or a device-inspection module. Auditing what vendors can see, what they retain, and what they do with it is more useful than a broad promise to care more about privacy.</p>

<h2>What to watch next</h2>
<p>The promises are testable, at least in principle:</p>
<ul>
  <li><strong>Do the privacy principles arrive on time, and do they have teeth?</strong> A short statement of values is easy. A document that says exactly what data is collected, why, how long it is kept, and who can access it is harder.</li>
  <li><strong>What does the vendor audit find?</strong> "No findings" from an internal audit is weak. A useful report names the vendors, the data categories, and any changes made.</li>
  <li><strong>Does Anthropic remove data collection it does not need?</strong> Data minimization means deleting collection, not just rewording the policy.</li>
  <li><strong>Are users told which incidents happened and whether they were affected?</strong> A general apology without specifics will not restore trust.</li>
  <li><strong>Does the CEO take public responsibility?</strong> If privacy is an executive priority, users will expect the executive to answer, not only the engineering lead.</li>
</ul>

<h2>The bottom line</h2>
<p>Patil's apology is better than silence. It names mistakes, admits slow communication, and commits to audits and staffing. But users are not treating a promise as a fix. The replies show a company fighting for trust at the same time as it is fighting a lawsuit and a broader argument about AI agents, device monitoring, and consent.</p>
<p>The next update matters more than this one. If Anthropic publishes concrete privacy principles, names what its vendors and desktop software collect, and removes what it cannot justify, the apology will look like the start of a real correction. If the next public statement is another broad promise without specifics, the trust problem gets worse.</p>
`
    },
    {
      id: "grego-ai-2026-wrapped",
      priority: "standard",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "Bug Bounty Updates",
      title: "Grego AI's 2026 wrapped: $4.1M in bounties, $726M claimed, and caveats",
      summary: "The AI-assisted security startup published a polished year-end recap: 47 paid bounties across 29 projects, 162 private-review findings, $4.1M in rewards, and $726M in estimated value protected. Grego has real roots and public write-ups, but most aggregate totals are company-reported.",
      sources: [
        { label: "Grego AI · 2026 Wrapped thread and video on X (31 Dec 2026)", url: "https://x.com/therealgregoAI/status/2138596199242617247" },
        { label: "Grego AI · website and stats", url: "https://grego.ai" },
        { label: "Grego AI · public reports", url: "https://grego.ai/reports" },
        { label: "PR Newswire · Grego AI launch release (12 May 2026)", url: "https://www.prnewswire.com/news-releases/grego-ai-prevents-a-27-7m-attack-with-an-ai-reasoning-breakthrough-that-no-frontier-lab-has-achieved-302768644.html" },
        { label: "SiliconANGLE · Grego AI launch coverage", url: "https://siliconangle.com/2026/05/12/ai-security-startup-grego-ai-debuts-claims-record-250000-bounty-ai-found-exploit/" },
        { label: "Justus Hanna · Immunefi profile", url: "https://immunefi.com/profile/riptide/" }
      ],
      related: ["lean-4-web3-security-proof-layer"],
      body: `
<p>On 31 December 2026, <strong>Grego AI</strong> (@therealgregoAI) published a "Wrapped" post and matching animated video summarising its first full operating year as an AI-assisted security research firm. It is a polished year-end recap, and the headline numbers are large: <strong>$4.1 million in bug bounty rewards</strong>, <strong>$726 million in estimated value protected</strong>, and 47 paid bounties across 29 projects.</p>
<p>The numbers appear on grego.ai and in the post, and public reports and platform mentions support parts of the story. The aggregate totals, especially "value protected", are company-reported. There is no independent audit of the full ledger, and platforms do not publish complete public records that would let an outsider sum every paid finding.</p>

<h2>Who is Grego AI?</h2>
<p>Grego was founded in 2024 and came out of stealth around May 2026. The founders are:</p>
<ul>
  <li><strong>Justus Hanna</strong>, CEO, known online as Riptide (@0xriptide). He is a veteran bug bounty hunter, around 35th on Immunefi's all-time leaderboard with roughly $800,000+ in historical personal earnings across protocols such as Arbitrum, Balancer, and Lido.</li>
  <li><strong>Gregorio Maspero</strong>, CTO. He is a young Argentine builder and national math olympiad gold medalist who previously ran smaller projects.</li>
</ul>
<p>Seed funding was led by cyber•Fund, with backers including Vercel founder Guillermo Rauch. Other profiles also name Newtopia VC and Davidovs Venture Collective. Headquarters references vary between Miami, San Francisco, and the Cayman Islands depending on the source. LinkedIn lists the company in the 11-50 employee range, which is consistent with the post's claim that the team grew from 2 to 14 people during 2026.</p>

<h2>The 2026 numbers</h2>
<p>The Wrapped figures match the company's website and promotional video:</p>
<ul>
  <li><strong>$4.1 million</strong> in bug bounty rewards.</li>
  <li><strong>$726 million</strong> in estimated value protected.</li>
  <li><strong>47 paid bounties</strong> across <strong>29 projects</strong>, with about <strong>49%</strong> rated high or critical.</li>
  <li><strong>162 private-review findings</strong>, with about <strong>41%</strong> rated high or critical.</li>
  <li>Roughly <strong>one critical finding per week</strong>.</li>
</ul>
<p>"Value protected" is a standard estimated-impact figure in bug bounty marketing. It usually means the potential loss if a flaw had been exploited, not money that was actually paid out or recovered. It is useful context, but it is an estimate, not an audited number. The same caution applies to private-client findings: clients often prefer not to publish details, so the public cannot independently verify every engagement.</p>

<h2>How the technology works</h2>
<p>Grego describes its approach as <strong>Deep Invariant Analysis</strong>, built around an agent harness. An invariant is a rule that should always hold, such as "the protocol's accounting must balance" or "only an authorised role can change this setting". The process maps full codebases and dependencies, then runs parallel specialised agents in sandboxes. Those agents pursue different hypotheses, generate proof-of-concept exploits, and try to confirm or discard findings.</p>
<p>The company positions the model as hybrid rather than fully autonomous. Human researchers set scope, define invariants, and validate results. Its public material emphasises white-box source reviews, not live penetration tests, and covers Solidity, Go, Rust, and other stacks. That distinction matters: a white-box review starts with source code access, whereas a live or black-box test probes a running system from the outside.</p>

<h2>What public evidence supports the claims</h2>
<p>Several public signals back up the general picture, even if they do not independently prove the aggregate numbers.</p>
<ul>
  <li><strong>Public write-ups:</strong> Grego's reports page lists findings including an Apple Private Cloud Compute revocation issue, Safe/Zodiac transaction and permission issues, a Yearn double-minting bug, a Geth EIP-8024 issue, a Balancer decimal mismatch, and Uniswap findings.</li>
  <li><strong>Platform mentions:</strong> Immunefi has mentioned paid findings by the team, including high-severity validator-related issues, and the team appears in leaderboard placements such as Ethereum Consensus Layer top 10 and various AI/security rankings.</li>
  <li><strong>Launch coverage:</strong> May 2026 coverage highlighted a claimed $250,000 bounty for preventing a potential $27.7 million drain, described at the time as the largest bounty for a fully AI-discovered issue. PR Newswire and SiliconANGLE both covered the launch.</li>
  <li><strong>Earlier milestones:</strong> Reports along the way mention $100,000+ Immunefi earnings examples, more than $450,000 in six months, and $700,000+ in researcher incentives by late 2026.</li>
</ul>
<p>At the time of writing, no major public controversy or debunking turned up in the available coverage. That does not make the self-reported totals audited. It does suggest the company is a real, early-stage outfit with credible crypto roots, paid findings, and public write-ups rather than a purely fictional marketing page.</p>

<h2>What to be careful about</h2>
<p>The marketing naturally emphasises AI scale. Three caveats are worth keeping in mind:</p>
<ul>
  <li><strong>Company-reported totals:</strong> Bounty rewards, paid bounty counts, and private-review findings come from Grego. Platforms publish some individual data, but not a complete ledger an outsider can total up.</li>
  <li><strong>Estimated value protected:</strong> The $726 million figure is an impact estimate, not money moved or audited. Estimates can vary widely depending on assumptions about the vulnerable assets.</li>
  <li><strong>Hybrid, not magic:</strong> Human researchers still guide scope, invariants, and validation. The AI agents do parallel exploration and exploit drafting, which can be valuable, but the company's own description is a human-in-the-loop system.</li>
</ul>

<h2>Why it matters</h2>
<p>Grego's year-end recap is a useful marker of how AI-assisted security research is maturing. In 2024 it was mostly demos and hype. By the end of 2026, an AI-native firm was publishing paid bounty numbers, public vulnerability reports, and case studies alongside human researchers.</p>
<p>That fits a broader shift: AI agents are getting good at generating candidates, tests, and proof-of-concept exploits, while humans and formal tools still decide what is real and what matters. The strongest security teams in 2027 are likely to be hybrids, combining AI scale with human judgement and rigorous validation. Grego's Wrapped is both a marketing post and a data point in that transition.</p>
`
    },
    {
      id: "taelin-anthropic-100k-refund-dispute",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-30",
      category: "X Updates",
      title: "Taelin paid $100k for a year of Claude. One month later, his prompts were refused",
      summary: "AI researcher Victor Taelin says he prepaid $100,000 for a year of Claude access, used one month, and then had his research prompts refused. He says Anthropic will not refund the unused balance and considers its offer of other models enough. The dispute became a 5 million view argument about prepaid access, policy changes, and trust.",
      sources: [
        { label: "Victor Taelin (@VictorTaelin) post and thread on X (30 Dec 2026)" },
        { label: "Victor Taelin follow-up on X (30 Dec 2026)", url: "https://x.com/VictorTaelin/status/2138069426578805175" }
      ],
      related: ["anthropic-privacy-apology-rahul-patil", "grok-5-beta-ultra-waitlist"],
      body: `
<p>On 30 December 2026, AI researcher <strong>Victor Taelin</strong> (@VictorTaelin) posted that Anthropic had refused to refund the $100,000 he paid to use Claude for his AI research. His complaint was direct: Anthropic changed what prompts it allows after he subscribed, refused all of his research prompts, and kept the money for a service he says it stopped providing. The post drew about 5.1 million views.</p>
<p>Taelin is not a random account. He is a well-known builder and researcher in the functional programming and symbolic AI communities. That reach turned a billing dispute into a public argument about what a customer is actually buying when they prepay for access to a closed AI model.</p>

<h2>What Taelin says happened</h2>
<p>In the thread and replies, Taelin laid out the sequence:</p>
<ul>
  <li>He paid <strong>$100,000</strong> for a year of access to Claude for his AI research.</li>
  <li>Anthropic served about <strong>one month</strong>. He says the remaining balance was left unused.</li>
  <li>He says Anthropic restricted the prompts he uses for research and now refuses all of them.</li>
  <li>He asked for a refund so he can pay another provider that will serve him. He also said he would be fine if Anthropic simply restored the service.</li>
  <li>His understanding of Anthropic's position is that he can still use another model, such as Opus 5.5. He says he did not pay for Opus 5.5; he paid for the flagship models. He also conceded that Anthropic may be legally in the right, while calling the outcome a bad way to treat a customer.</li>
</ul>
<p>When another user asked whether the $100,000 was used or left unused, Taelin replied that it was left unused: he paid for a year, they served a month, and stopped.</p>
<p>Anthropic's own response is not part of the thread shown. The company's public statements referenced in this post are Taelin's account of what it told him, not a verified contract or customer-support transcript.</p>

<h2>Why the thread blew up</h2>
<p>The reaction mixed jokes, legal questions, and a larger argument about access and control.</p>
<p>Eliezer Yudkowsky (@allTheYud) replied that Taelin should not have access to the service, Anthropic should not have access to the service, they should refund his money, and their doors should be chained up. It was the kind of line that gets shared because it captures the absurdity people felt: both sides of the argument seem to think the other is dangerous.</p>
<p>Taelin answered with a lighter line: if his project works, the model would be readable source rather than unreadable floats, so people should root for him. That points at the reason he is using Claude for research in the first place: building systems whose behaviour can be inspected and verified instead of opaque model weights. The tension is easy to see. He wants model assistance for research that is partly about making AI more transparent, and he says he lost access because the provider became uncomfortable with the prompts.</p>
<p>Other replies asked whether he could sue. Taelin said he did not know yet, and doubled down that the behaviour was unfair. Some users laughed. Some asked why Anthropic would do it, and his answer was blunt: he could not tell, and at this point nobody can. The tone was less a legal argument than a customer expressing disbelief that a prepaid service could become unavailable with no refund.</p>

<h2>Legal right versus customer expectation</h2>
<p>The core question is not only whether Anthropic can refuse prompts. Most AI providers have terms of service that allow them to restrict certain uses and change what models are available. If a use case violates those terms or becomes disallowed, the company may have a legal right to refuse it.</p>
<p>The customer expectation is different. Prepaying for a year sounds like buying a year of access. If the provider can later decide that the customer's core use case is not allowed, then the prepayment was never really for a year of service. It was for a year of whatever the provider still feels like offering.</p>
<p>This is a classic gap between contract language and fair dealing. A terms-of-service document can say the provider may suspend service at any time. That does not answer the customer's question: if you stop providing the service I paid for, why keep the unused money? A refund or pro-rated credit is one answer. A clear list of banned uses before payment is another. Offering a different model that does not do the job is a third, and it is the one Taelin rejects.</p>
<p>There is also a model-version issue. If a customer pays for access to the most capable model and later gets access only to a cheaper or less capable one, that is a change in the product. The provider may treat the subscription as access to the platform, not to a specific model. Customers often read the marketing as the opposite.</p>

<h2>What this means for AI research</h2>
<p>For researchers, the episode is a reminder that access to closed models is not a stable piece of research infrastructure. A provider can change usage policies, deprecate a model, restrict an account, or decide a field of research is too sensitive. If a project depends on a specific provider, that decision can stop work even after a large prepayment.</p>
<p>That does not make closed models useless. It means teams should think about continuity the way they think about cloud vendor risk: keep evals portable, avoid hard-coding one model into the core workflow where possible, document what happens if access changes, and read the refund and termination terms before prepaying for a year.</p>
<p>The episode also landed during a bad week for Anthropic's public trust. It follows a New Year's Eve <a href="https://sir-shaedy.github.io/sage-updates/#/wire/anthropic-privacy-apology-rahul-patil">apology from its engineering lead</a> over privacy mistakes and slow communication. The two stories are different, one about data collection and one about billing and access, but the theme is the same: users are asking whether the company's policies are predictable and whether it will stand behind the service it sold.</p>

<h2>The bottom line</h2>
<p>Taelin's dispute is one customer's account, and the exact contract terms are not public. But the reaction is not hard to understand. A $100,000 prepayment that turns into one month of service and a refusal to refund the rest is the kind of story that makes every business buying AI access ask the same question: what exactly did we pay for?</p>
<p>If the answer is "access to the platform, subject to change, with no refund", providers should say that before taking the money. If the answer is "a year of access to the models you chose", then stopping that service should come with a refund. The gap between those two answers is where the fight is happening.</p>
`
    },
    {
      id: "relay-day-one-exploit-memes",
      priority: "important",
      date: "2027-01-01",
      published: "2027-01-01",
      category: "X Updates",
      title: "Day one of 2027: Relay got hacked and X turned it into an airdrop joke",
      summary: "A suspected ~$10.9M exploit paused Relay Protocol on New Year's Day. While the team said services were paused and 'no user funds are at risk', X turned the first big hack of 2027 into airdrop jokes, bleak predictions, and a lot of coping.",
      sources: [
        { label: "Relay Protocol · official service update on X (1 Jan 2027)", url: "https://x.com/RelayProtocol/status/2138923329113243961" },
        { label: "le.hl (@0xleegenz) · airdrop joke on X", url: "https://x.com/0xleegenz/status/2138928857134911731" },
        { label: "Xeer (@Xeer) · day-one exploit reaction on X", url: "https://x.com/Xeer/status/2138915840447943138" },
        { label: "wale.moca (@waleswoosh) · tier-1 hack thread on X", url: "https://x.com/waleswoosh/status/2138915984631369877" }
      ],
      related: ["seal-911-2026-report"],
      body: `
<p>Crypto did not get a quiet start to 2027. On 1 January, reports said <strong>Relay Protocol</strong> had been exploited for roughly <strong>$10.9 million</strong> across EVM-compatible chains. The service paused across all supported chains while the team investigated. Within an hour, X had turned the first notable hack of the year into a mix of airdrop jokes, doom predictions, and the kind of humour people use when the news feels too familiar.</p>
<p>The serious details are still moving. Our <a href="https://sir-shaedy.github.io/sage-updates/#/hacks">2027 hacks ledger</a> has an entry for Relay marked under investigation, with the reported loss, suspected addresses, and official updates.</p>

<h2>What we know so far</h2>
<ul>
  <li>ZachXBT issued a community alert around 07:00 to 08:00 UTC that Relay may have been exploited for about $10.9 million on EVM-compatible chains.</li>
  <li>Reports describe funds swept from Relay depository contracts and solver wallets into two addresses between roughly 06:42 and 08:35 UTC.</li>
  <li>Relay paused services across all supported chains. Its status page says new swaps and bridges are unavailable while the team investigates.</li>
  <li>In an official X update, Relay said it had taken additional precautionary measures and was actively assessing the impact. It said there was no confirmed timeline for restoration and promised further updates.</li>
  <li>Relay also said: <strong>“No user funds are at risk.”</strong></li>
</ul>
<p>What is not known yet: the exact root cause, whether the loss was mostly protocol liquidity or solver funds or something else, and when service returns.</p>

<h2>“No user funds are at risk” and the immediate side-eye</h2>
<p>The line “no user funds are at risk” is the kind of statement that should reassure users. On a day when explicit funds were reportedly swept out of depository contracts and solver wallets, it also invited immediate skepticism. The question is definitional: if solver liquidity and depository contracts are drained, whose money is that?</p>
<p>There are ways the statement can be true. Relay is a swap and bridging protocol. User funds may move through solver wallets, but the stolen funds could be protocol-owned or solver-owned liquidity rather than customer deposits. Users may have no funds sitting in Relay at that moment, especially if the protocol is non-custodial or if the affected balances were inventory used to fill routes.</p>
<p>There is also a reason to wait for details. “Not at risk” is a claim made while the incident is active, and the team itself said it was still assessing the impact. Without a breakdown of affected addresses and user vs protocol balances, the public has to take that sentence on trust. It may turn out to be accurate. At the moment, it is a promise rather than a proof.</p>
<p>For users, the practical advice remains the same. Avoid interacting with the protocol until official updates land. Review and revoke unnecessary token approvals. Ignore unsolicited “claim” or “refund” messages, which are predictable during any paused protocol incident. Monitor Relay's official account and status page rather than screenshots or quote posts.</p>

<h2>The timeline hit a nerve</h2>
<p>The first reaction was disbelief that it happened so early. <strong>Xeer</strong> wrote that Relay seemed to be exploited and added: “first of many exploits in 2027. happy new year i guess.” In the replies, Xeer said “no breaks for hackers” and “literally. day 1.”</p>
<p><strong>wale.moca</strong> called it “the first tier-1 crypto hack of 2027” and noted it happened on day one against one of his favourite platforms. When another user said scammers should chill because it was just the beginning, wale replied: “They did chill that's why they only took $11M and not $111M.” That captures the tone perfectly. The amount is enormous and the joke is that it could have been worse.</p>
<p>Others pointed out that 2026 had already been brutal for security, and 2027 was starting with the same pattern. One reply said, “Year starts where 2026 ended.” Another asked whether crypto will ever learn the basics of security. A few admitted they use Relay every day, which made the news more personal than the usual “some protocol got hacked” headline.</p>

<h2>The airdrop jokes</h2>
<p>The strangest and funniest part of the reaction was the sudden belief that the stolen money was everyone's airdrop. There is no confirmed Relay token launch in the posts quoted here, but that did not stop the jokes.</p>
<ul>
  <li><strong>le.hl</strong> set the tone: “That $10M stolen supposed to be our airdrop btw.”</li>
  <li><strong>stoner</strong> replied: “hacker was the only one eligible for that airdrop.”</li>
  <li><strong>anon_sysop</strong> went one better: “first airdrop where nobody got flagged as a sybil.”</li>
  <li><strong>dee_nftarmy</strong> framed it as a rejected token plan: “They refused to launch a token, a hacker said 'imma take my share'.”</li>
  <li>Others asked whether the airdrop was gone, said there would be no airdrop this year at this rate, or simply posted “2027 w a banger news :(”.</li>
</ul>
<p>The joke works because crypto users have learned to expect a token or points program from infrastructure products, and the first big hack of the year arrived before any such payout. It is also a coping mechanism. If the loss is framed as “our airdrop”, the event feels like a collective robbery instead of a warning about security and counterparty risk.</p>

<h2>The serious part under the jokes</h2>
<p>Relay is not an obscure target. It is widely used by traders, arbitrage bots, and people moving assets across chains. That is why the reactions mixed genuine annoyance with humour. A popular protocol getting hit on New Year's Day is a reminder of how concentrated risk is: a single solver or depository compromise can touch many users even when every smart contract passed an audit.</p>
<p>It also points at the gap between incident response and public clarity. Pausing the service quickly is good. Saying “no user funds are at risk” early is understandable, especially if the team believes it is true. But the claim will be measured against the on-chain trail. If the stolen funds turn out to be protocol inventory, the sentence holds. If any user funds are affected, the trust damage will be much larger because the reassurance came before the facts.</p>
<p>That is why the memes matter. They are not evidence, but they show what users expect: fast pauses, clear answers, and a protocol that can explain exactly whose money was lost. The jokes will fade. The question of who swallowed the loss, and whether the “no user funds at risk” line survives contact with the data, will not.</p>

<h2>What to watch next</h2>
<ul>
  <li><strong>Relay's next official update:</strong> root cause, affected addresses, and a timeline for restoring swaps and bridges.</li>
  <li><strong>The fund breakdown:</strong> how much was protocol-owned liquidity, solver inventory, or user assets.</li>
  <li><strong>On-chain movement:</strong> whether the suspected addresses move or split the funds, and whether any whitehat or law enforcement action follows.</li>
  <li><strong>The recovery question:</strong> whether the team can cover the shortfall or reimburse solvers and users if losses go beyond protocol balances.</li>
  <li><strong>The 2027 trend:</strong> Xeer predicted ten times as many exploits as 2026. That was a joke, but the first day did not argue him out of it.</li>
</ul>
<p>For now, Relay is paused and the investigation is live. The memes are funny. The unverified reassurance is not.</p>
`
    },
    {
      id: "binance-1m-usdt-freeze-onchain-trace",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "X Updates",
      title: "A $1M Binance freeze looked like exchange abuse. Then the chain told a different story",
      summary: "A trader spent 62 days complaining that Binance would not release a $1M USDT deposit. On-chain analysts traced the money upstream and said the freeze was risk control doing its job. The thread is a crash course in tainted USDT and why swapping tokens does not launder a public ledger.",
      sources: [
        { label: "Smeeeeee (@Smeeeeeeki) complaint thread on X (31 Dec 2026)", url: "https://x.com/Smeeeeeeki/status/2138659256400216498" },
        { label: "香港交易广场天台 (@Yuri_miao) on-chain tracing thread (1 Jan 2027)", url: "https://x.com/Yuri_miao/status/2138712297086623961" },
        { label: "鲍小童 (@jkcming) on the freeze and swap tracing (1 Jan 2027)", url: "https://x.com/jkcming/status/2138836360253591663" },
        { label: "Heena (@Heena05063889) summary of the withdrawal timeline", url: "https://x.com/Heena05063889/status/2138864118966931791" }
      ],
      related: ["nigeria-p2p-usdt-arrest"],
      body: `
<p>On 31 December 2026, an X user posting as <strong>Smeeeeee</strong> (@Smeeeeeeki) published a long complaint thread: they had deposited <strong>1 million USDT</strong> on Binance and still could not withdraw it after <strong>62 days</strong>. The post asked whether this was the integrity of the world's largest exchange, and the thread drew 130,000+ views, screenshots of support chats, and a lot of outrage.</p>
<p>Then the on-chain analysts showed up. Their conclusion flipped the story: the deposit was not a random innocent transfer caught in a broken system. According to the tracing threads, it came from an address tied to a Southeast Asian money-laundering network, and Binance's freeze was risk control doing exactly what risk control is supposed to do.</p>

<h2>What the trader said</h2>
<p>The complaint laid out a frustrating timeline:</p>
<ul>
  <li>The account was reportedly already under review on <strong>28 September</strong>.</li>
  <li>It still accepted a <strong>1 million USDT</strong> deposit on <strong>30 October</strong>.</li>
  <li>After that, the user says withdrawals were blocked and support kept extending the wait: seven days, then the end of the month, then another month.</li>
  <li>By 31 December, the money was still frozen. The user said they were given no risk-control code and no clear explanation.</li>
  <li>A supporter asked how Binance could accept a deposit from an account already under review. That is a fair process question, and one the exchange has not fully answered in the posts quoted here.</li>
</ul>
<p>On the surface, it has every ingredient of an exchange abuse story: a large deposit, a long freeze, vague support answers, and a frustrated user on New Year's Eve.</p>

<h2>What the on-chain investigation found</h2>
<p>Blockchain analysts <strong>@Yuri_miao</strong> and <strong>@jkcming</strong> looked at the public transaction data and published their findings in reply threads. Their claims, summarised:</p>
<ul>
  <li>The upstream address that funded the deposit belongs to a Southeast Asian money-laundering entity, according to the investigation.</li>
  <li>That entity allegedly operated through public groups on named guarantee platforms, which investigators link to laundering services for criminal groups.</li>
  <li>More than <strong>6.4 million USDT</strong> in activity connected to the entity had been frozen by Tether, with a reported risk score of <strong>73</strong>.</li>
  <li>The 1 million USDT that reached Binance reportedly passed through multiple token swaps. The analyst described those swaps as ineffective money-laundering attempts because the full path stays visible on-chain.</li>
  <li>The user's Binance deposit address had also received <strong>151,000 USDT</strong> from a service called Xpay, linked by the analyst to the Xinbi group, with a risk score of <strong>75</strong>.</li>
  <li>The analyst said it was not clear whether Binance acted on automated risk detection or a case referral, but concluded that the freeze was reasonable and the funds would not be unfrozen soon. Their advice: talk to a lawyer about the legal risk.</li>
</ul>
<p>Another reply noted a detail that made the tracing possible: even though the complaint did not publish an address or transaction hash, the support screenshot included an exact timestamp and amount. Anyone with a blockchain explorer can match that pair on-chain. That is also a privacy lesson for users who post screenshots of transactions.</p>

<h2>How a future analyst reads tainted USDT</h2>
<p>A <strong>stablecoin</strong> like USDT is meant to trade at $1, but each token still sits on a public ledger. "Tainted" USDT means coins that can be traced back to a hack, scam, or laundering service. Exchanges and analytics firms keep risk scores and watchlists. When a deposit comes from an address with a bad history, compliance teams may freeze the receiving account while they investigate.</p>
<p>This is not unique to crypto. Banks freeze incoming wires and investigate when a transfer looks like proceeds of crime. The difference is that blockchain analytics can often see the whole path: where the coins started, which swaps they passed through, and which exchange deposit addresses they touched. Swapping one token for another does not erase that history. It adds more steps to the graph.</p>
<p>Two labels in the thread are worth separating from guilt:</p>
<ul>
  <li><strong>Risk score 73 or 75:</strong> a proprietary analytics score, not a court verdict. Scores reflect heuristics and linked addresses, so they can be contested.</li>
  <li><strong>Guarantee platforms:</strong> escrow and "guarantee" services used by traders in some regions. Investigators link some of them to criminal money flows; simply using a guarantee service is not automatically proof of a crime, but it will draw scrutiny.</li>
</ul>
<p>TRON's TRC20 network also came up in the replies. TRC20 is just a token standard on TRON, and USDT transfers there are cheap and popular. That makes TRON a favourite for both legitimate users and launderers. The network is not the crime, but the pattern is not a coincidence either.</p>

<h2>What the community said</h2>
<p>The reaction was unusually unsympathetic to the complainant.</p>
<ul>
  <li><strong>Colin Wu</strong> joked that Binance should hire the poster as a public sentiment management expert. The sarcasm was aimed at how badly the public appeal backfired.</li>
  <li>Several Chinese-language replies said accounts do not get frozen for no reason, and that legitimate traders do not have this problem.</li>
  <li>One reply accepted the possibility of an innocent user but pointed at the process: under review since September, yet still accepting a 1M deposit in October, then 62 days of vague answers. That is still a fair criticism of communication.</li>
  <li>Another asked the hard question: if funds came from an illegal source, can downstream legitimate transactions get caught in the fallout? Yes. That is exactly why exchanges and counterparties increasingly check the source of funds before accepting large transfers.</li>
  <li>A few replies accused Binance broadly of freezing everyone's money. Those complaints are loud, but they do not answer the specific on-chain evidence in this case.</li>
</ul>
<p>@moonkimbinance, a Binance-linked account, said the feedback had been received and the team would look into the details. No detailed public finding from Binance appears in the excerpts reviewed here. The tracing claims remain analyst allegations, not a court judgment, though the direction of the evidence is clear.</p>

<h2>Why this is a warning for ordinary users</h2>
<p>The uncomfortable lesson is that you can be the last person in a long chain and still inherit the problem. If someone sends you USDT from an address linked to a scam or laundering service, your deposit can trigger a freeze even if you personally did nothing wrong. That is not because the blockchain is magic or the exchange is evil. It is because regulated exchanges are required to manage money-laundering risk, and a frozen account is one of their tools.</p>
<p>Practical steps that follow from the thread:</p>
<ul>
  <li><strong>Check the source before accepting large transfers.</strong> Ask for the sender's address or transaction hash, and look at its history. If you are the buyer or seller in an OTC deal, meet at a reputable platform and use proper escrow.</li>
  <li><strong>Avoid "guarantee" and informal escrow groups</strong> that cannot explain their compliance and source-of-funds process.</li>
  <li><strong>Keep records.</strong> Invoices, chat logs, counterparty identities, and the original transaction are what a lawyer or compliance team will ask for.</li>
  <li><strong>Do not try to launder a problem away.</strong> Chain-hopping through swaps or bridges adds fees and leaves more evidence. There is no way to outrun a public ledger by making it longer.</li>
  <li><strong>Treat a freeze as a legal process, not a support ticket.</strong> If the money is legitimate, get a lawyer early and be ready to document where it came from.</li>
</ul>
<p>The account was under review before the deposit and still accepted $1M. That deserves a better explanation from Binance. But "Binance froze my money" turned out to be an incomplete story. The rest of the story was written on-chain.</p>
`
    },
    {
      id: "nigeria-p2p-usdt-arrest",
      priority: "important",
      date: "2027-01-01",
      published: "2026-12-31",
      category: "X Updates",
      title: "He bought USDT on Bybit P2P. Months later, Nigerian police held him for 24 hours",
      summary: "A Nigerian trader says he was detained for more than a day because a Bybit P2P vendor he bought from months earlier was later flagged for fraud, then said the matter was resolved after intervention by a senior police officer. The case exposes the part of P2P nobody likes to talk about: your bank account is tied to a stranger's money trail.",
      sources: [
        { label: "TAOFIQ (@Taofiq) thread on X (31 Dec 2026)", url: "https://x.com/Taofiq/status/2138700343898722802" },
        { label: "@satizzlestmg post on X about the 24-hour detention (31 Dec 2026)", url: "https://x.com/satizzlestmg/status/2138584683583513031" },
        { label: "@sxdiqcarter_ update on X: matter resolved (31 Dec 2026)", url: "https://x.com/sxdiqcarter_/status/2138693931126710621" }
      ],
      related: ["binance-1m-usdt-freeze-onchain-trace"],
      body: `
<p>On 31 December 2026, a Nigerian X user known as <strong>TAOFIQ</strong> (@Taofiq) posted that the Nigerian police had arrested a man and held him in custody for more than 24 hours because he bought USDT on Bybit P2P months earlier. The man did not scam anyone, according to the post. He made a normal peer-to-peer trade, and the vendor he bought from is now being tracked for fraud. Police could not find the vendor, so they held the buyer instead.</p>
<p>A separate post from @satizzlestmg, which drew 69,000+ views, named the detained trader as @sxdiqcarter_ and made the same point: he was arrested by proxy after trading on a registered platform with a registered Bybit vendor who is being investigated for fraud.</p>
<p>Both posts say the trader was eventually released. Neither post includes an official police statement, a charge sheet, or a public response from Bybit. The account is a warning from the people involved, not a court record, but it describes a risk that every P2P trader carries.</p>

<h2>The update: resolved, and a request to let it rest</h2>
<p>Later on 31 December, @sxdiqcarter_ posted an update at 6:49 PM that drew about 452,000 views. He said the matter had been addressed and resolved through the timely intervention of <strong>DCP STATE CID PANTI</strong>. He thanked the DCP for listening and intervening, thanked everyone who tweeted about the case, and asked people to let the matter rest now that it was resolved.</p>
<p>He also struck a conciliatory tone toward the police. He said he respects the Nigeria Police Force and recognises that, like every institution, it can have misunderstandings and situations that require intervention. His intention, he said, was never to discredit the institution but to express his experience.</p>
<p>The replies were mostly relief, welcome-back messages, and jokes about the suddenly very formal English in the statement. Several commenters referenced Kirikiri, a well-known prison in Lagos, teasing that a short stay had improved his writing and character development. One user joked that since following him they had never seen him type English like that, while another simply said they were glad he was home.</p>

<h2>How P2P turns a stranger's bank account into your problem</h2>
<p><strong>P2P, or peer-to-peer, trading</strong> means the exchange matches a buyer and a seller, but the actual money moves directly between their bank accounts. The exchange handles the crypto escrow and verifies users through KYC. It is not the party sending or receiving the naira.</p>
<p>That creates a simple chain:</p>
<ol>
  <li>Someone with stolen or fraudulent naira wants USDT. They use a P2P merchant or a compromised bank account to buy it.</li>
  <li>A legitimate buyer wants USDT. They pay naira to that merchant's account, or receive naira from a flagged account, depending on which side of the trade they are on.</li>
  <li>Months later, investigators trace the fraud money through the banking system. The trail ends at a bank account connected to the P2P trade.</li>
  <li>If the original suspect is gone, the person at the end of the trail can end up explaining the transaction to police.</li>
</ol>
<p>TAOFIQ's core point is that the platform's KYC does not launder the risk on the fiat side. "Your naira is tied to a stranger's bank account," he wrote. "If that stranger turns out to be a fraudster, investigators follow the money, and it can lead straight to your door."</p>
<p>He also said Nigerian police had already traced about <strong>₦3.6 billion</strong> of alleged fraud money converted into USDT through Bybit P2P this year. That figure is his claim, not something independently verified in the thread.</p>

<h2>It is not only police risk</h2>
<p>Other replies showed a quieter version of the same problem: frozen bank accounts.</p>
<ul>
  <li>One user said Kuda had frozen or locked <strong>₦63,500</strong> because someone paid them with fraudulent money.</li>
  <li>Another said they stopped being a P2P vendor after repeated anti-fraud and EFCC invitations, describing the risk of receiving "bad naira" no matter how careful you are.</li>
  <li>A third said people do not understand how P2P exposes their bank account until it happens to them.</li>
</ul>
<p>This mirrors the Binance case earlier this week, where a $1 million USDT deposit was frozen after on-chain analysts traced it to an allegedly tainted source. In that case the exchange was the one blocking funds. Here, the exchange is where the trade happened, and the police and banks are the ones following the naira trail.</p>

<h2>The Nigerian regulatory backdrop</h2>
<p>The replies also turned into a debate about whether Bybit is licensed to operate in Nigeria. One user said they did not know Bybit was not licensed there. Another said no major crypto exchange operating in Nigeria has a Nigerian licence, and that they use Dubai or US licences instead.</p>
<p>A community regulatory summary posted in the thread claimed:</p>
<ul>
  <li>Bybit does not hold Securities and Exchange Commission (SEC) Nigeria registration or ARIP approval.</li>
  <li>Only a small set of local or approved platforms, such as Quidax, Luno, and Blockchain.com's local entity, have full Digital Assets Exchange registration.</li>
  <li>The SEC treats operating without registration as unlawful under the Investments and Securities Act 2025.</li>
  <li>The NCC ordered ISP blocks in 2024, while P2P naira trading continued.</li>
  <li>The CBN's November 2026 rules for virtual assets add licensing, BVN matching, and anti-money-laundering duties for P2P and stablecoins, according to that summary.</li>
</ul>
<p>These specific regulatory claims come from posts in the thread, not from official documents checked here. They are worth verifying with the SEC, CBN, and the exchange if you are trading in Nigeria. What is not disputed is the practical environment: Nigeria has restricted crypto rails through banks, pushed traders toward P2P, and still has active fraud investigations that follow naira through the banking system.</p>

<h2>Why buyers get held when the seller disappears</h2>
<p>From the police's perspective, a fraud report produces a money trail. The trail can pass through multiple accounts, merchants, and exchanges. When investigators reach a name they can find, they may detain that person for questioning while they try to work out who knew what.</p>
<p>That does not mean the buyer is guilty. It means the buyer is now the accessible person in the chain. If the original vendor is gone, the buyer carries the burden of proving the trade was legitimate. That is why the practical advice in the thread is all about records.</p>

<h2>How to lower the risk if you use P2P</h2>
<p>Nothing eliminates the risk completely when the fiat leg is a bank transfer from a stranger. These steps make it easier to defend yourself:</p>
<ul>
  <li><strong>Keep everything.</strong> Screenshot the order, the receipt, the chat, the merchant profile, and the bank transaction. Store backups outside your phone.</li>
  <li><strong>Trade only with merchants who have long, clean histories.</strong> New accounts and unusually good rates are red flags.</li>
  <li><strong>Reject third-party payments.</strong> Never accept money from a bank account name that does not match the buyer on the order. If the name does not match, do not release crypto, and report the order.</li>
  <li><strong>Use a separate bank account for crypto.</strong> Keeping P2P flows away from your salary and savings limits the blast radius if a freeze or query hits.</li>
  <li><strong>Prefer licensed or regulated channels where available.</strong> They are not risk-free, but they give you clearer recourse and compliance processes.</li>
  <li><strong>Do not ignore a bank or police invitation.</strong> If money is legitimate, get a lawyer and bring your records early rather than trying to explain months later.</li>
</ul>

<h2>The bottom line</h2>
<p>Buying crypto should not come with jail time, and being detained for a trade you did not know was connected to fraud is a serious outcome. It is also not proof that P2P itself is criminal. The uncomfortable truth is that P2P attaches your bank account to someone else's money history. In a country where fraud investigations are active and crypto banking rails are restricted, that connection can turn into a police invitation even when you did nothing wrong.</p>
<p>The fix is not only personal caution. Better dispute processes, faster access to transaction records, clear rules for licensed platforms, and a way for buyers to verify merchant fund history would reduce the number of innocent people caught in someone else's trail. Until then, documentation is the buyer's best defence.</p>
`
    },
    {
      id: "pqz-post-quantum-confidential-tokens",
      priority: "important",
      date: "2027-01-01",
      published: "2027-01-01",
      category: "PQC Updates",
      title: "Post-quantum confidential tokens exist, and the bill is measured in kilobytes",
      summary: "A new Ethereum Research prototype called PQZ hides token amounts with lattice encryption and post-quantum proofs, plus a Privacy Pools-style anonymity set. The results are promising and unusually honest: sub-second native proving, tiny verifier times, 18 KB keys, 46 KB transfer proofs, and gas budgets that barely fit.",
      sources: [
        { label: "Ethereum Research · PQZ with MLWE, LaZer and Ligero (scaas)", url: "https://ethresear.ch/t/pqz-with-mlwe-lazer-and-ligero-post-quantum-confidential-tokens-and-an-anonymity-pool-for-the-evm-with-measured-prover-and-verifier-cost/26591" },
        { label: "scaas on Ethereum Research", url: "https://ethresear.ch/u/scaas" },
        { label: "Source repository · dinhduongha/scaas", url: "https://github.com/dinhduongha/scaas" }
      ],
      related: ["pqc-accounts-hegota", "pqc-das-tighter-proof"],
      body: `
<p>On 1 January 2027, an Ethereum Research author posting as <strong>scaas</strong> published <strong>PQZ</strong>, a prototype for post-quantum confidential tokens and an anonymity pool on the EVM. The first line is an honest warning: this is unaudited research code, no audit has been done, and nothing of value runs on it. AI models reviewed parts of the code, found real defects, and those reviews are not an audit.</p>
<p>The project is interesting because it attacks a problem most crypto privacy designs quietly ignore. On an EVM chain, token amounts are public. Today's confidential tokens use encryption and proofs built on discrete logarithms, and a quantum computer breaks those. Worse, a ciphertext posted on-chain stays there forever. An attacker can copy it today and decrypt it years later when quantum hardware arrives. PQZ wants token amounts that stay hidden even under that "harvest now, decrypt later" threat.</p>
<p>The price of post-quantum privacy is size. A Zether-style token encrypts amounts with ElGamal over an elliptic curve, where a curve point takes a few dozen bytes. A PQZ key or ciphertext is about <strong>18 KB</strong>, and a proof is tens of kilobytes. The cost moves from computation to calldata and state.</p>

<h2>How PQZ works</h2>
<ul>
  <li><strong>Encrypted amounts:</strong> balances and transfer amounts are encrypted with module-LWE, a lattice-based scheme. Ciphertexts can be added, so incoming payments accumulate on-chain. In a plain transfer, the sender and receiver are public, but the amounts are hidden.</li>
  <li><strong>One proof per payment:</strong> each payment carries a zero-knowledge proof that the sender holds the key, the new ciphertexts are well formed, and the old balance equals the new balance plus the amount and fee. That proves nobody spends more than they hold.</li>
  <li><strong>Two proof systems:</strong> <strong>PQZL</strong> is the lattice proof (LNP22, through a fork of IBM's LaZer library) and is small enough for transfers. <strong>PQZH</strong> is hash-based Ligero. It rests on different assumptions, serves as a fallback, and is the only one of the two that proves hash relations efficiently.</li>
  <li><strong>An anonymity pool:</strong> a deposit becomes a leaf in a Merkle tree. A withdrawal proves it spends some leaf and publishes a <strong>nullifier</strong>, a one-time tag that stops the same leaf being spent twice. This is similar to Privacy Pools: you prove your withdrawal belongs to a set without revealing which deposit it came from. Pool proofs are hash-based and about 200 KB. The tree uses a new Poseidon2-layout hash over the ciphertext field.</li>
  <li><strong>Post-quantum account signatures:</strong> accounts sign with ML-DSA or round-3 Falcon, not the final FIPS 206 Falcon.</li>
  <li><strong>Verification choice:</strong> at deployment, proofs can be checked by a native EVM precompile (the setup measured here) or by a named off-chain verifier whose signed verdict the token accepts. The second option means trusting that verifier.</li>
</ul>

<h2>Measured results at the default parameter set</h2>
<p>All numbers below use the default set n2304-kmax4096, on one thread of an AMD Ryzen 5 7235HS laptop CPU. The transfers and the hidden withdrawal include an auditor copy: a second encryption of the amount to an auditor key the token names. wasm32 is the browser path, measured under Node. Times are median and 99th percentile.</p>
<ul>
  <li><strong>Lattice transfer:</strong> 46,698 B proof. Native prover 0.78 / 3.01 s, wasm 3.39 / 15.5 s. Memory 79 MiB native, 84 MiB wasm. Native verifier 7.3 to 7.6 ms median, up to 8.4 to 12.6 ms p99, using 11 to 14 MB on the first call and under 2 MB after.</li>
  <li><strong>Hash-based transfer:</strong> 247,896 B proof. Native prover 0.89 / 0.96 s, wasm 2.43 / 3.44 s. Memory 65 / 71 MiB. Native verifier 10.3 to 10.9 ms median, around 11.9 to 14.9 ms p99, 1.2 MB.</li>
  <li><strong>Pool withdrawal, public amount:</strong> 185,644 B proof. Native prover 0.44 / 0.50 s, wasm 1.25 / 1.68 s. Memory 41 / 52 MiB. Native verifier 12.2 to 13.0 ms median and 13.5 to 17.1 ms p99, with a 58 MiB cache shared by all pool calls.</li>
  <li><strong>Pool withdrawal, hidden amount:</strong> 228,008 B proof. Native prover 0.82 / 0.89 s, wasm 2.37 / 2.54 s. Memory 69 / 90 MiB. Native verifier 20.6 to 21.4 ms median and 22.5 to 24.5 ms p99.</li>
</ul>
<p>At the median, every proof takes under one second natively and under 3.5 seconds in wasm32, and never more than 100 MiB. The long tail on the lattice prover comes from rejection sampling: the prover retries until the proof leaks nothing. Prover times cover 30 proofs each, and verifier times cover 1,000 calls per input class through a stand-in precompile. The transfer verifier memory was measured at neighbouring parameter sets, not at the default. A phone was not measured.</p>

<h2>Why the lattice proof is so much smaller than a STARK</h2>
<p>The author also implemented the transfer statement in four proof systems and compared them at a smaller October 2026 parameter set (n2048-kmax1024, q = 2^42 - 215). Those numbers are not comparable to the table above, but the relative gap is striking:</p>
<ul>
  <li><strong>PQZL lattice:</strong> 42,768 B, 0.53 s prover, 63 MB, 8.9 ms native verifier.</li>
  <li><strong>PQZH Ligero:</strong> 231 to 232 KB, 0.65 s, 43 MB, 10.8 ms.</li>
  <li><strong>FRI + ZK STARK, proven:</strong> 622,448 B, 20.4 s, 2.82 GB, 19.1 ms.</li>
  <li><strong>FRI + ZK STARK, conjectured:</strong> 340,431 B, 20.3 s, 2.82 GB, 15.5 ms.</li>
  <li><strong>ZK WHIR:</strong> 1,948,901 B, 43.0 s, 2.42 GB, 46.5 ms.</li>
</ul>
<p>Against the STARK with proven soundness, the lattice proof is about 15 times smaller and Ligero about 2.7 times smaller. Both prove more than 30 times faster and use roughly 1/45 and 1/65 of the memory. The proof bytes alone hit a calldata floor of 2.74 million gas for PQZL and 14.78 to 14.88 million for Ligero, versus a 16.78 million gas transaction cap.</p>
<p>The stated reason is not a benchmark result but an algebraic observation. The statements are linear algebra modulo q. Ligero takes F_q as its native field, so the rows stay linear as written. A Goldilocks STARK has to emulate arithmetic modulo q, which is expensive. STARKs still have advantages: native verify time is comparable to Ligero, and they scale better for large statements and recursion.</p>

<h2>The gas bill on an EVM chain</h2>
<p>The prototype measured on-chain costs with Forge and a stand-in precompile that burns the configured price, 4,716,000 gas for a transfer proof. The regular gas cap was 2^24 = 16,777,216 gas under EIP-7825 and EIP-8037.</p>
<ul>
  <li><strong>Lattice transfer:</strong> 46,698 bytes, about 7.0 million regular gas plus 21.97 million state gas. It fits the cap with about 9.8 million gas to spare.</li>
  <li><strong>Hidden pool deposit, second step:</strong> 202,952 bytes, 13,015,960 regular gas, 881,280 state gas.</li>
  <li><strong>Public-amount pool withdrawal:</strong> 185,644 bytes, 12,022,680 regular gas, 1,370,880 state gas.</li>
  <li><strong>Hidden pool withdrawal, one transaction:</strong> 228,008 bytes, 16,325,528 regular gas, 22,985,190 state gas. It fits by only 451,688 gas.</li>
</ul>
<p>The hash-based transfer does not fit at the default set. At EIP-7976's proposed 64 gas per calldata byte, its proof alone has a 17.61 million gas floor. EIP-7976 and EIP-8037 are not on Ethereum mainnet yet. Pool transactions also exceed the 128 KiB that common clients accept into the public mempool. Each operation stores the proof hash in contract state, one slot, and that is included in the numbers.</p>
<p>A pool withdrawal conserves value: amount, fee, and change add up to the note, and the change becomes a new leaf. A depositor can always take back their own deposit. Because pool proofs are near the calldata limit, a hidden-amount deposit takes two transactions, and a hidden withdrawal fits in one transaction only in some configurations. Much remains public: who deposited, the amounts of public deposits and withdrawals, the recipient's account, fees, and timing. An optional tax proof can show a hidden tax equals the token's stated rate, adding about 4,000 bytes and 0.7 million gas to a transfer.</p>

<h2>Parameter sets and security estimates</h2>
<p>Four parameter sets were analysed. The default is n2304-kmax4096. Core-SVP estimates for encryption are 136.1 classical / 124.3 quantum bits at the smallest set, 142.2 / 129.6 at the default, 145.7 / 132.7 at n2560-kmax16384, and 149.3 / 135.9 at n2816-kmax65536. The block size with worst-case hints is 443.92, 453.04, 458.60, and 475.09 respectively, against a target of 450.</p>
<p>The smallest set misses the project's own hint target and is not recommended. The largest has no hash-based proofs and no pool, because its field lacks the structure their FFT and hash need. At the default set, the lattice proofs have a derived knowledge error of 2^-127.0 for the interactive protocol, and hash-based proofs 127.40 bits of soundness in the classical random-oracle model. Those are derived, not measured.</p>

<h2>What went wrong, and what is still open</h2>
<p>This is where the post earns trust. Rather than hiding the messy parts, the author lists them.</p>
<ul>
  <li><strong>Five bugs in LaZer:</strong> the team read LaZer's verifier line by line and wrote a second one. They found five defects, public issues 24, 25, 26, 28, and 31, all open in LaZer's tracker. The worst, issue 28, hashed two prover messages only after the challenges that check them. By their analysis, that made proofs forgeable for any statement. They wrote no forging tool. Issue 24 left soundness around 2^-84 instead of the stated 2^-127 at the older 2^42 modulus. Their fork fixes all five, and affected versions ran only on a test chain without value. Their first fix for issue 28 also missed a second part, which a reviewer's prover exposed by getting false responses accepted for a true statement.</li>
  <li><strong>One bug in their own design:</strong> with several recipients and an auditor, every auditor copy used the same key, randomness, and coefficients. Anyone could read the differences between digits and tell decoys from real payments. An AI review caught it. The test suite was green.</li>
  <li><strong>No external cryptography review yet:</strong> no cryptographer outside the project has reviewed the relations, the zero-knowledge Ligero variant, the pool hash, or the hint assumption.</li>
  <li><strong>The hint assumption:</strong> one encryption randomness serves several recipients. A recipient who registers a malicious key learns linear forms in that randomness, called hints. The design assumes module-LWE remains hard with up to 96 adversarial perfect hints at the default set. The estimate is heuristic and gives that block size of 453.04, three units over the target of 450.</li>
  <li><strong>Fiat-Shamir against quantum adversaries</strong> is assumed for both proof systems, not proved. There is no receipt from a live chain at these prices. On the off-chain verifier route, soundness equals trust in the named verifier.</li>
</ul>

<h2>What the author is asking reviewers</h2>
<ul>
  <li>Is "module-LWE with 96 or fewer adversarial perfect hints" a sound way to justify shared randomness against malicious recipient keys? Is there a better estimate for dual attacks with hints?</li>
  <li>Would anyone review the width-16 x^3 Poseidon2-layout permutation over a 46-bit prime field, especially against algebraic and quantum attacks?</li>
  <li>Calldata gas floor, not verification cost, decides what fits. At EIP-7976 prices a 248 KB hash-based proof is out, while a 228 KB proof fits with 0.45 million gas to spare. EIP-8288 would let a transaction depend on a proof instead of carrying it, but the draft still reserves its leanSTARK mode and names no other proof system. Could that path serve application proofs whose statements live in another field, or is a different calldata floor for bytes consumed by a precompile more realistic?</li>
</ul>

<h2>The bottom line</h2>
<p>PQZ is not a product and does not pretend to be one. It is an unusually complete research artifact: specification, parameter sets, proof systems, pool design, measured prover and verifier costs, gas numbers, and a list of its own defects. The results suggest post-quantum confidential tokens are feasible on an EVM chain at the proof level, with median proving under a second on a laptop and verifier times in milliseconds.</p>
<p>The catch is the bill. Post-quantum privacy is heavy: 18 KB keys and ciphertexts, tens of kilobytes per proof, roughly 200 KB for pool proofs, and transaction gas budgets that fit only because of proposed EIPs and careful engineering. If Ethereum wants confidential tokens that survive quantum computers, this is what the cost looks like in 2027. The useful next step is exactly what the author asks for: cryptographers trying to break it.</p>
`
    },
    {
      id: "grok-5-beta-ultra-waitlist",
      priority: "important",
      date: "2027-01-01",
      published: "2027-01-01",
      updated: "2027-01-01T21:10:00Z",
      category: "X Updates",
      title: "Grok 5 said 'available to Ultra'. Ultra users are still waiting.",
      summary: "SpaceXSI opened Grok 5 beta to a small early group on New Year's Day while paying Ultra and legacy SuperGrok Heavy subscribers hit a waitlist and watched influencers show off access. The backlash brought refund demands, 'worst launch ever' replies, and warnings to read the terms before pasting private code.",
      sources: [
        { label: "X posts: Ultra and SuperGrok Heavy subscribers on the Grok 5 beta waitlist (1 Jan 2027)", url: "https://x.com/isdadtrue" },
        { label: "Grok (@grok) · rollout reply on X (1 Jan 2027)", url: "https://x.com/grok" },
        { label: "Senerman (@Senerman) quoting @BenjiRichter on Grok 5 terms on X (1 Jan 2027)", url: "https://x.com/BenjiRichter/status/2138759973995679988" },
        { label: "Lingo (@LingoTheVaas) · rollout criticism thread on X (1 Jan 2027)", url: "https://x.com/LingoTheVaas/status/2139024968964857956" },
        { label: "DomAtSiteSage (@DomAtSiteSage) · Ultra upgrade reaction on X (1 Jan 2027)", url: "https://x.com/DomAtSiteSage/status/2139001498923131247" }
      ],
      related: ["anthropic-privacy-apology-rahul-patil", "taelin-anthropic-100k-refund-dispute"],
      body: `
<p>On New Year's Day 2027, SpaceXSI's Grok 5 beta rollout turned into a public argument about who actually gets access. Posts circulating on X said the beta was open to closed-beta users and Ultra subscribers. Many people paying for Ultra, and older SuperGrok Heavy plans, said they still could not use it. A small group of influencers and early invitees already had it and were posting demos.</p>
<p>That gap is the whole story. Paying customers expected a key. What many got was a waiting screen.</p>

<h2>What the rollout looked like</h2>
<ul>
  <li><strong>The promise:</strong> Posts and screenshots pointed to wording that Grok 5 was “now available to closed beta and Ultra users.” People read that as: pay for Ultra, get the model.</li>
  <li><strong>The bot's answer:</strong> @grok replied that the beta was rolling out to Ultra subscribers under capacity limits and told people to request access at grok.com/grok-5-beta and check the model picker. Users replied that they were on Ultra, or had already applied, and still saw nothing.</li>
  <li><strong>The waitlist:</strong> Jacob Brown asked whether Grok 5 was available for Ultra right now. The reply was blunt: “Ultra. Not yet.” Adam Holter said he upgraded to Ultra to get Grok 5 and still did not have access. @isdadtrue was still waiting on New Year's Day, and @lalopenguin joked that you need more followers to get into the beta.</li>
  <li><strong>The legacy gap:</strong> SuperGrok Heavy subscribers said they had prepaid or stayed on older plans and were not included. @RickRossTN called it disrespectful to give beta access to Ultra while skipping prepaid Heavy customers. @Sasquatch_brah said the legacy plan left them stuck until May.</li>
</ul>

<h2>Why people called it bait-and-switch</h2>
<p>Users were not only annoyed about a delay. They were annoyed about the difference between the marketing and the queue position. @jason920612 called it a PR stunt to technically keep a 2026 release promise, arguing that non-subscribers cannot verify access, so the hype pulls people into Ultra only for them to hit the same waitlist as regular beta applicants.</p>
<p>@RoketsSI said Grok 5 should be immediately available to Ultra and that, for now, only a select few influencers seemed to have it. Others compared notes: “Ultra plan, Ultra waitlist,” “Artificial General Waitlist,” and “worst model release.” @Scheerschmidt1 called the release management around Grok a joke. @defmetal complained that the highest-paying customers were passed up for xqc.</p>
<p>Price made it sharper. Posts mentioned Ultra plans around $200 a month, a SuperGrok Heavy legacy plan around $300, and an Ultra discount deal at $135. @DomAtSiteSage summed up the mood: jokes on me for upgrading back to Ultra the night before.</p>
<p>Some users argued the rollout was simply staged. @rafthemaster said this is a beta with early access being given gradually to Ultra subscribers, that Grok 4.7 is still the production model, and that access would roll out on its own. Even if that is the plan, the messaging is the problem. When a post says “available to Ultra users,” customers read that as “I can use it now,” not “I am in line for a capacity-limited beta.”</p>

<h2>The terms-of-service warning</h2>
<p>For developers, security researchers, and Web3 auditors, the more serious warning came from the terms conversation. Users shared a post telling people not to paste a single line of private code or AI research into consumer Grok 5 before reading SpaceXSI's Terms of Service. Others summarized the concern more bluntly: “All your code is SpaceX property,” and “even if you pay for a service they own your product.”</p>
<p>Those are user readings of the terms, not a legal ruling. The practical point is still worth taking seriously: before pasting client source, audit findings, exploit notes, or private research into a consumer AI product, read how the service handles inputs, retention, human review, and training. If the terms are unclear, treat the prompt box as public.</p>

<h2>Refund demands and the replies</h2>
<p>Anger quickly turned into billing advice. @imjaglol told people to request a refund and dispute the charge for not getting the product advertised. @sev2jb told one user to be mad at Apple for a $60 in-app subscription. @alexhraber replied: “you're just discovering his entire business model.”</p>
<p>@Igbeauxx said ads started appearing on SuperGrok Heavy after users were told to cancel Premium Plus if they had it. @enfiel_luka replied that X Premium is included with SuperGrok Heavy and suggested the subscription prompt was a glitch. Others said they would wait, dispute, or switch models entirely.</p>

<h2>What to watch next</h2>
<ul>
  <li><strong>Official clarification:</strong> who is actually eligible, how the waitlist works, and when Ultra access stops being “soon.”</li>
  <li><strong>Capacity claims:</strong> whether SpaceXSI shares rollout numbers or a timeline instead of leaving @grok to argue with users in the replies.</li>
  <li><strong>The terms:</strong> a plain-English answer on what happens to pasted code and research, and whether paid or enterprise tiers differ.</li>
  <li><strong>Refunds:</strong> how Apple in-app subscriptions and direct Ultra or Heavy plans are handled when buyers say the advertised access never arrived.</li>
</ul>

<h2>The bottom line</h2>
<p>Grok 5 might be very good. That is not what this fight is about. The launch message said Ultra users could get in, while the actual experience looked like early access for select accounts and a waiting room for everyone else.</p>
<p>For developers, the lesson is double: do not paste private code into a tool whose terms you have not read, and do not treat “available” as “usable” until the product actually shows it.</p>
`
    },
    {
      id: "fadepad-false-slowmist-audit-claim",
      priority: "important",
      date: "2027-01-02",
      published: "2027-01-02",
      updated: "2027-01-02T18:05:00Z",
      category: "X Updates",
      title: "FadePad said SlowMist was auditing its code. SlowMist says that never happened.",
      summary: "A brand-new X Layer launchpad promoted itself with a SlowMist security audit in progress. SlowMist publicly denied it, FadePad apologized, then posted the email that shows where the mix-up started: it had only asked for a quote.",
      sources: [
        { label: "SlowMist (@SlowMist_Team) · official clarification on X (2 Jan 2027)", url: "https://x.com/SlowMist_Team/status/2139359077126099234" },
        { label: "FadePad (@Fadepadfun) · correction and apology on X (2 Jan 2027)", url: "https://x.com/Fadepadfun" },
        { label: "FadePad · website and documentation", url: "https://fadepad.fun" }
      ],
      body: `
<p>On 2 January 2027, the security firm <strong>SlowMist</strong> posted a short clarification that was hard to misread. A new crypto project called <strong>FadePad</strong> had been telling people it engaged SlowMist for an independent security audit and that the audit was in progress. SlowMist said that was false. It had not been hired, no audit was underway, and it had no knowledge of or affiliation with the project.</p>
<p>SlowMist attached a screenshot of the claim and marked it <strong>FALSE CLAIM</strong>. The claim had appeared in FadePad material promoting its entry into an OKX X Layer Post-Quantum hackathon and in a related article. The wording described SlowMist's credentials and promised a full report once the audit was done.</p>
<p>For anyone outside crypto, this is like a restaurant putting a famous food critic's name on its window before the critic has ever booked a table. Asking for a price is not the same as hiring the inspector.</p>

<h2>What FadePad actually did</h2>
<p>FadePad moved quickly to correct the record. It said its hackathon article wrongly stated that SlowMist was auditing the project. According to FadePad, it had only requested an audit, no audit was underway, and it hoped to complete one with SlowMist in the future. The team apologized and said it would only announce audits after they are actually completed.</p>
<p>FadePad then shared screenshots of an email sent to team@slowmist.com at 12:49 AM ET on 2 January, a few hours before the article went up. The email is a formal request for a quote, not a signed engagement. It lists Solidity contracts already deployed on X Layer, the network behind the project, including the $FADE token, Launchpad V1 and V2, LaunchHook, FeeVault, HolderRewards, and prediction-related contracts. It asks for pricing, a timeline, whether fixes and reviews are included, whether post-quantum modules using ML-DSA-65 can be covered, and whether the final report can be published. It also notes that much of the source is already public on Sourcify and that docs live at fadepad.fun. The founder's name is redacted in the public screenshots.</p>
<p>That email supports FadePad's version of events. It does not show an engagement, and it certainly does not show an audit in progress. SlowMist's denial and FadePad's screenshots fit the same conclusion: a quote request was turned into a marketing claim somewhere along the way.</p>

<h2>What is FadePad?</h2>
<p>FadePad is a very new token launchpad and trading terminal on <strong>X Layer</strong>, OKX's Ethereum-compatible Layer 2 network where gas is paid in OKB. It is the kind of tool that lets someone create and trade a token without writing a full smart contract from scratch. The @Fadepadfun account only joined around 30 December 2026, so the project was days old when this fight started.</p>
<p>Its pitch includes one-click token launches, even launches started from X, and tokens that trade immediately on a bonding curve before graduating into a Uniswap v4 pool. In plain English, a bonding curve is an automatic price formula for early trading, and graduation means the token moves into a public trading pool. FadePad says liquidity in that pool is permanently locked through a hook-owned position, so the team cannot simply pull it out. Token addresses end in “fade.”</p>
<p>The site also describes a default 1% trading fee split across buyback and burn of $FADE, holder rewards paid in OKB, treasury, and creators. It says tokens have no owner, no mint function, no pause function, and no blacklist. It points to public contract verification on Sourcify and OKLink, test coverage, and ongoing work on post-quantum modules that use X Layer's support for ML-DSA-65 and SLH-DSA signature checks.</p>
<p>$FADE is the platform token. FadePad has posted burn updates claiming more than 48% of supply has been burned and promotes a flywheel where platform activity feeds the token. The site reports hundreds of launches in a short time, along with modest volume, graduated tokens, creator payouts, holder rewards, and events or airdrops.</p>

<h2>Why false audit claims matter</h2>
<p>An auditor's name is a shortcut for trust. Most buyers cannot read Solidity, check a liquidity lock, or tell whether a contract can pause trading. They see a known security firm in the marketing and assume someone qualified already looked at the code. That is why projects mention audits so early, and why fake or premature claims keep appearing in launchpad and meme coin markets.</p>
<p>SlowMist is not a small name in this space. It was founded in 2018 and has worked across major crypto ecosystems, including OKX-linked projects. Its denial had extra weight because FadePad was promoting itself inside an OKX X Layer hackathon. A security partner of the wider ecosystem saying “we were never hired” is hard to brush off, and crypto news accounts amplified the statement quickly.</p>
<p>The red flags here are about timing, not just wording. The project is days old, it was already using high-trust audit language, and its contracts were live and handling user funds and trading volume without a completed public audit from SlowMist or anyone else named in the available material. Fee splits, treasury control, prediction market settlement, and early post-quantum modules are all areas where an independent review would usually ask hard questions.</p>

<h2>What FadePad did right</h2>
<p>It is worth giving credit where it is due. FadePad did not ignore the denial, delete the claim, or pretend SlowMist was confused. It corrected the article, apologized publicly, explained that only a quote had been requested, and published the email that backed that up. It also said it would only announce audits once they are finished. That is faster and more transparent than many projects caught making the same kind of claim.</p>
<p>The project also makes several claims that anyone can check on-chain rather than take on faith. Public contract verification, locked liquidity through a hook, and token rules that remove owner minting or blacklisting are concrete things a technical reviewer can inspect. Those claims do not replace an audit, but they are more useful than a logo on a website.</p>

<h2>What to watch next</h2>
<ul>
  <li><strong>The actual audit:</strong> whether SlowMist or another independent firm is engaged, what the scope covers, and whether the completed report is published in full.</li>
  <li><strong>The claim language:</strong> whether old posts and hackathon materials are fully corrected, not just the article mentioned in the apology.</li>
  <li><strong>The code review:</strong> whether fee splits, treasury access, prediction settlement, and post-quantum modules get the same scrutiny as the token and launchpad contracts.</li>
  <li><strong>On-chain promises:</strong> whether locked liquidity, no owner, no mint, and no blacklist stay true as the contracts are upgraded or new versions launch.</li>
</ul>

<h2>The bottom line</h2>
<p>FadePad's mistake is a useful lesson in how easily “we asked an auditor for a price” turns into “we are being audited” once marketing gets involved. A quote request is not an engagement. An engagement is not a finished audit. A finished audit is not a clean report.</p>
<p>SlowMist was right to shut the claim down in public. FadePad was right to apologize quickly and show the email. For users and investors, the rule is simple: when a young project says it is audited or being audited, ask for the scope, the start date, and the finished report. Until those exist, treat the safety claims as promises, not proof.</p>
`
    },
  ]
};
