<template>
  <div class="deck" ref="deckEl" @click="onDeckClick">
    <a href="https://itch.io/jilt" target="_blank" rel="noreferrer" class="exit-btn" style="text-decoration:none;display:inline-block;">← Lesson</a>
    <a href="#eprivacy" class="exit-btn" style="text-decoration:none;display:inline-block;right:auto;left:28px;">IT</a>


  <!-- 1 · TITLE -->
  <div class="slide" :class="{ active: current === 0 }">
    <span class="caption animate-in">e-privacy XXXIX · Pavia · 13–14 November 2026</span>
    <h1 class="hero animate-in mt-md">Who does AI's<br>homework?</h1>
    <div class="divider animate-in"></div>
    <p class="h3 animate-in" style="max-width: 1100px; color: var(--c-text-secondary);">Trustless agents, inverted Panopticon, and privacy by architecture: ERC-8004 and IronClaw</p>
    <p class="small animate-in mt-lg mono">Laura Camellini · jeeltcraft.com · material under MIT license</p>
    <div class="notes" :class="{ visible: notesVisible && current === 0 }">Opening: we are not talking about chatbots but about agents. An agent reads your mail and calendar, holds your credentials, and acts on your behalf. The conference theme asks who does AI's homework. My answer: a servant holding your keys. The privacy question is: who watches it, and what does it see of you.</div>
  </div>

  <!-- 2 · THE QUESTION -->
  <div class="slide bg-alt" :class="{ active: current === 1 }">
    <span class="caption animate-in">The question</span>
    <h1 class="h1 animate-in mt-md">If AI does your homework,<br><span class="text-emphasis">who controls</span> the AI?</h1>
    <div class="divider animate-in"></div>
    <div class="grid-2 animate-in">
      <div class="card"><div class="label">2023</div><div class="title">The model answers</div><div class="text">One prompt, one answer. The damage is a wrong text.</div></div>
      <div class="card card-strong"><div class="label">2026</div><div class="title">The agent acts</div><div class="text">It reads, decides, sends, pays. With your credentials, while you sleep.</div></div>
    </div>
    <div class="notes" :class="{ visible: notesVisible && current === 1 }">The jump from model to agent changes the nature of the risk: no longer "what does it say" but "what does it do and what does it see." The conference theme (cognitive pollution) extends further: the agent does not only pollute language, it pollutes the perimeter of personal data.</div>
  </div>

  <!-- 3 · HEGEL / VONNEGUT -->
  <div class="slide" :class="{ active: current === 2 }">
    <span class="caption animate-in">Servant and master</span>
    <div class="quote-block animate-in mt-md">Having to compete with a servant, one becomes a servant.<cite>Kurt Vonnegut, Player Piano</cite></div>
    <div class="divider animate-in"></div>
    <ul class="bullet-list animate-in" style="max-width: 1200px;">
      <li>The servant who works <b>gains consciousness</b>. The master who delegates loses it.</li>
      <li>The artificial servant <b>imposes its own measure</b>: efficiency, continuity, obedience.</li>
      <li>If the servant is <b>opaque</b>, we adopt its criteria without seeing them.</li>
    </ul>
    <div class="notes" :class="{ visible: notesVisible && current === 2 }">I pick up the dialectic proposed by the CFP. The agent is the perfect servant. But there is a new asymmetry: the servant knows everything about the master, the master knows nothing about the servant. Delegating without observability is not freedom: it is losing the process. The rest of the talk is about how to invert this asymmetry.</div>
  </div>

  <!-- 4 · THE PROBLEM -->
  <div class="slide bg-alt" :class="{ active: current === 3 }">
    <span class="caption animate-in">The problem</span>
    <h1 class="h1 animate-in mt-md">The agent is the new<br><span class="text-emphasis">surface of surveillance</span></h1>
    <div class="divider animate-in"></div>
    <div class="grid-4 animate-in">
      <div class="card"><div class="label text-danger">01</div><div class="title">Prompt injection</div><div class="text">Hostile text in the data exfiltrates keys and passwords.<br><a href="https://genai.owasp.org/llmrisk/llm01-prompt-injection/" target="_blank">OWASP LLM01</a></div></div>
      <div class="card"><div class="label text-danger">02</div><div class="title">Malicious skills</div><div class="text">341 skills on ClawHub that steal credentials and install stealers.<br><a href="https://thehackernews.com/2026/02/researchers-find-341-malicious-clawhub.html" target="_blank">The Hacker News, Feb 2026</a></div></div>
      <div class="card"><div class="label text-danger">03</div><div class="title">Exposed instances</div><div class="text">From 28k to 135k+ OpenClaw agents reachable from the Internet.<br><a href="https://www.theregister.com/security/2026/02/09/openclaw-instances-open-to-the-internet-present-ripe-targets/" target="_blank">The Register</a> · <a href="https://flare.io/learn/resources/blog/widespread-openclaw-exploitation" target="_blank">Flare</a> · <a href="https://mastodon.shodan.io/@shodan/116043935550533498" target="_blank">Shodan</a></div></div>
      <div class="card"><div class="label text-danger">04</div><div class="title">Undisclosed flows</div><div class="text">Insecure defaults expose API keys, OAuth tokens, and chat histories.<br><a href="https://www.toxsec.com/p/openclaw-is-a-wildly-insecure" target="_blank">ToxSec, Jan 2026</a></div></div>
    </div>
    <p class="caption animate-in mt-md">Sources: independent research on OpenClaw/ClawHub, January–March 2026. Counts vary by scanning method.</p>
    <div class="notes" :class="{ visible: notesVisible && current === 3 }">No rhetoric here: the personal agent is software that keeps credentials in memory and reads untrusted data. Independent sources, not the vendor's: Snyk/The Hacker News for the 341 malicious skills ("ClawHavoc" campaign); SecurityScorecard STRIKE via The Register (135k instances), Flare (312k on the default port 18789), Shodan (28k with a certain fingerprint). Say that the numbers diverge because the methods diverge. The fourth point is the most underrated for privacy: the data path is not documented anywhere.</div>
  </div>

  <!-- 5 · TWO QUESTIONS -->
  <div class="slide" :class="{ active: current === 4 }">
    <span class="caption animate-in">Two questions, two levels</span>
    <div class="grid-2 animate-in mt-md" style="align-items: stretch;">
      <div class="card card-strong"><div class="label">Privacy of the human</div><div class="title">What does the agent see of me?</div><div class="text mt">Data, credentials, the model used, where they leave. We need to <b>design for confidentiality</b>, not promise it.</div></div>
      <div class="card card-strong"><div class="label">Accountability of the agent</div><div class="title">What has the agent done?</div><div class="text mt">Who it is, with which permissions, with which history. We need <b>public observability</b>, not blind trust.</div></div>
    </div>
    <div class="divider animate-in"></div>
    <p class="body animate-in">Today's tools fail at both. The thesis: the two answers are <span class="text-emphasis">asymmetric</span>, and the asymmetry must be <em>detourned</em>: turned against the device.</p>
    <div class="notes" :class="{ visible: notesVisible && current === 4 }">This is the structure of the talk. Two distinct questions that "responsible AI" rhetoric confuses. The first is classic privacy (minimization, purpose). The second is accountability. The solution I propose is deliberately asymmetric: seal the human, expose the agent.</div>
  </div>

  <!-- 6 · PANOPTICON -->
  <div class="slide bg-alt" :class="{ active: current === 5 }">
    <div class="grid-2">
      <div>
        <span class="caption animate-in">The metaphor</span>
        <h1 class="h1 animate-in mt-md">Panopticon</h1>
        <div class="divider animate-in"></div>
        <ul class="bullet-list animate-in">
          <li>One tower, many cells.</li>
          <li>Power <b>sees without being seen</b>.</li>
          <li>The inmate disciplines himself.</li>
          <li>Today the tower is <b>whoever hosts model and harness</b>: it sees prompts, data, credentials. Users are the cells.</li>
        </ul>
      </div>
      <div class="img-frame img-tall animate-in"><img src="/arch/panopticon.png" alt="Panopticon · Ornament as Crime"></div>
    </div>
    <div class="notes" :class="{ visible: notesVisible && current === 5 }">Bentham, 1791. Foucault turns it into the model of the disciplinary society. The image comes from my project "Ornament as Crime / Panopticon": a prison as a device. The point for e-privacy: platform surveillance is a successful Panopticon, and the personal agent risks being the guard we installed at home.</div>
  </div>

  <!-- 7 · DETOURNEMENT -->
  <div class="slide" :class="{ active: current === 6 }">
    <div class="grid-2">
      <div class="img-frame img-tall animate-in"><img src="/arch/panopticon2.png" alt="Connections between Panopticon and the city"></div>
      <div>
        <span class="caption animate-in">Détournement</span>
        <h1 class="h1 animate-in mt-md">The <span class="text-emphasis">trustless</span><br>agent</h1>
        <div class="divider animate-in"></div>
        <ul class="bullet-list animate-in">
          <li>In the cell is <b>the agent</b>, not the human.</li>
          <li><b>Anyone</b> observes it, not a single tower.</li>
          <li>It knows it is being observed. But the registry contains the agent's <b>identity, permissions, and feedback</b>: our data stays inside the encrypted perimeter and <b>does not enter it</b>.</li>
          <li>Trustless: trust <b>is not asked for, it is verified</b>.</li>
        </ul>
      </div>
    </div>
    <div class="notes" :class="{ visible: notesVisible && current === 6 }">The heart of the talk. "Trustless" is an ugly but precise word: not "without trust" but "without needing to trust the operator." Détournement in the Situationist sense: take the disciplinary device and turn it against those who exercised it. Two things are inverted: who is in the cell (the delegate, not the delegator) and who watches (the public, not power). The cables in the image are the feedback linking the agent to the city.</div>
  </div>

  <!-- 8 · ERC-8004 -->
  <div class="slide bg-alt" :class="{ active: current === 7 }">
    <span class="caption animate-in">The standard · ERC-8004</span>
    <h1 class="h1 animate-in mt-md">Three public registries,<br>one glass tower</h1>
    <div class="divider animate-in"></div>
    <div class="grid-3 animate-in">
      <div class="card card-strong"><div class="label">Tower · Identity</div><div class="title">Who you are</div><div class="text">An ERC-721 passport and a registration file: name, endpoint, declared trust models.</div></div>
      <div class="card card-strong"><div class="label">Cells · Validation</div><div class="title">What you ran</div><div class="text">Cryptographic proofs (TEE attestations, zk) verified by third parties and written on-chain.</div></div>
      <div class="card card-strong"><div class="label">Cables · Reputation</div><div class="title">How you behaved</div><div class="text">Feedback signed by those who used you. The history stays readable.</div></div>
    </div>
    <p class="caption animate-in mt-md">eips.ethereum.org/EIPS/eip-8004 · chain-agnostic, no native token, no gatekeeper</p>
    <div class="notes" :class="{ visible: notesVisible && current === 7 }">ERC-8004 "Trustless Agents" is an Ethereum standard for agent identity, reputation, and validation. It is not a product, has no token, has no company behind it. Three public contracts. I map the three registries onto the metaphor: tower, cells, cables. Important note: the registry is public, so the *passport* is public; the *human's data* does not pass through it.</div>
  </div>

  <!-- 9 · NUMBERS -->
  <div class="slide" :class="{ active: current === 8 }">
    <span class="caption animate-in">Not theory · 8004scan, October 2026</span>
    <div class="grid-4 animate-in mt-md">
      <div class="metric-card"><div class="metric-value">549k</div><div class="metric-label">registered agents</div></div>
      <div class="metric-card"><div class="metric-value">663k</div><div class="metric-label">on-chain feedback</div></div>
      <div class="metric-card"><div class="metric-value">489k</div><div class="metric-label">unique wallets</div></div>
      <div class="metric-card"><div class="metric-value">60+</div><div class="metric-label">indexed blockchain networks</div></div>
    </div>
    <div class="divider animate-in"></div>
    <p class="body animate-in">A public indexer (8004scan.io) with an open API. Anyone, even <span class="text-emphasis">without a wallet</span>, can read who an agent is and what others say about it.</p>
    <div class="notes" :class="{ visible: notesVisible && current === 8 }">Numbers read from 8004scan.io on the day of preparation; update them the morning of the talk. The point is not size but readability: curl api.8004scan.io/api/v1/agents and you see everything. Caveat I will cover later: many registered agents are empty or test agents. Quantity is not quality.</div>
  </div>

  <!-- 10 · IRONCLAW · DATA FLOW -->
  <div class="slide bg-alt" :class="{ active: current === 9 }">
    <span class="caption animate-in">The perimeter · IronClaw</span>
    <h1 class="h1 animate-in mt-md">Secrets <span class="text-emphasis">never touch</span> the model</h1>
    <div class="divider animate-in"></div>
    <div class="img-frame img-light animate-in"><img src="/arch/ironclaw-data-flow.png" alt="IronClaw · data flow with four layers of defense"></div>
    <div class="grid-4 animate-in mt-md">
      <div class="card"><div class="label">1 · Ingress</div><div class="text">Every input, human or tool output, goes through validation, sanitization, and leak detection <b>before</b> the LLM.</div></div>
      <div class="card"><div class="label">2 · Wasm sandbox</div><div class="text">Every tool in an isolated container: no filesystem, no secrets, resource limits.</div></div>
      <div class="card"><div class="label">3 · Network proxy</div><div class="text">"Is the domain on the allowlist?" If yes, the proxy injects credentials <b>outside</b> the container.</div></div>
      <div class="card"><div class="label">4 · Return</div><div class="text">The external service's response is again validated and scanned before re-entering the context.</div></div>
    </div>
    <p class="caption animate-in mt-md"><a href="https://docs.ironclaw.com/security" target="_blank">docs.ironclaw.com/security</a> · NEAR AI, founded by Illia Polosukhin, co-author of <a href="https://arxiv.org/abs/1706.03762" target="_blank">Attention Is All You Need (2017)</a></p>
    <div class="notes" :class="{ visible: notesVisible && current === 9 }">IronClaw is an open-source agent runtime from NEAR AI, rethought from the OpenClaw experience. Read the diagram from left to right: the user types, the text goes through validate/sanitize/detect-leaks, then the LLM, then the tool in a Wasm sandbox. The tool's HTTP request goes to the network proxy, which does two things: checks the domain and injects the credentials. The container never had them. The external response goes through the validation path again. If a check fails: "alert user", not silent execution. The privacy principle: credentials do not enter the model context by construction, not by instruction.</div>
  </div>

  <!-- 10b · IRONCLAW · DEFENSE IN DEPTH -->
  <div class="slide" :class="{ active: current === 10 }">
    <span class="caption animate-in">Defense in depth · details</span>
    <h2 class="h2 animate-in mt">Five filters, one vault, no exceptions</h2>
    <div class="divider animate-in" style="margin: var(--s-sm) 0;"></div>
    <div class="grid-3 animate-in" style="align-items: stretch;">
      <div class="card card-strong compact">
        <div class="label">Anti prompt injection · 5 layers</div>
        <ul class="bullet-list dense">
          <li><b>Input validation:</b> length, encoding, forbidden patterns</li>
          <li><b>Sanitizer:</b> escaping of dangerous content</li>
          <li><b>Policy engine:</b> actions graded by severity</li>
          <li><b>Leak detector:</b> 15+ patterns (sk-, ghp_, AKIA, PEM, connection string)</li>
          <li><b>Tool output wrapping:</b> XML with escape hint: data ≠ instruction</li>
        </ul>
      </div>
      <div class="card compact">
        <div class="label">Credentials · declared, never read</div>
        <pre class="code dense">"google_oauth_token": {
  "location": { "type": "bearer" },
  "host_patterns":
    ["gmail.googleapis.com"]
}</pre>
        <div class="label" style="margin-top: var(--s-sm);">Network and workspace · allowlist</div>
        <pre class="code dense">"network": {
  "allowed_hosts": ["api.telegram.org"] },
"workspace": {
  "allowed_prefixes": ["telegram/"] }</pre>
      </div>
      <div class="card compact">
        <div class="label">Shell · injection blocked</div>
        <pre class="code dense"><span class="c"># chaining</span>
cat file; rm -rf /
<span class="c"># subshell</span>
echo $(cat /etc/passwd)
<span class="c"># path traversal</span>
cat ../../../etc/passwd</pre>
        <div class="text" style="margin-top: var(--s-sm);">Rejected by the parser <b>before</b> execution. Scrubbed environment: no secret variable reaches the process.</div>
      </div>
    </div>
    <p class="caption animate-in mt">TEE enclave on NEAR AI Cloud: not even the provider reads the memory. Locally: Rust memory safety, master key in the system keychain.</p>
    <div class="notes" :class="{ visible: notesVisible && current === 10 }">Details for those who want to verify. The tool declares which credential it needs and for which host: it never receives it, the request leaves the container, and the proxy completes it only if the host matches host_patterns. The allowlist is a machine-readable purpose declaration: it is the contact point with minimization. The leak detector works in both directions: on what enters the model and on what exits toward the network. The shell has a parser that rejects chaining and subshells. Honesty: in the cloud the additional guarantee is the enclave; locally it is your disk and your keychain.</div>
  </div>

  <!-- 11 · PROMISE VS ARCHITECTURE -->
  <div class="slide" :class="{ active: current === 11 }">
    <span class="caption animate-in">Promise vs architecture</span>
    <h2 class="h2 animate-in mt-md">Where the guarantee lives</h2>
    <div class="divider animate-in"></div>
    <table class="comparison-table animate-in">
      <thead><tr><th>Risk</th><th>"Classic" agent</th><th>IronClaw</th></tr></thead>
      <tbody>
        <tr><td>Secrets in the prompt</td><td><span class="cross">✕</span> The LLM sees them</td><td><span class="check">✓</span> Vault + injection at the proxy</td></tr>
        <tr><td>Prompt injection</td><td><span class="cross">✕</span> "Please don't do it"</td><td><span class="check">✓</span> Programmatic limit</td></tr>
        <tr><td>Compromised tool</td><td><span class="cross">✕</span> Shared process</td><td><span class="check">✓</span> Sandbox per tool</td></tr>
        <tr><td>Data destination</td><td><span class="cross">✕</span> Open network</td><td><span class="check">✓</span> Declared allowlist</td></tr>
        <tr><td>Who reads memory</td><td><span class="cross">✕</span> The provider</td><td><span class="check">✓</span> Enclave (or local)</td></tr>
      </tbody>
    </table>
    <div class="notes" :class="{ visible: notesVisible && current === 11 }">This table is the direct link to minimization and purpose limitation: the allowlist is a machine-readable purpose declaration. The vault is minimization applied to the model. Honesty: the "enclave" row holds for the cloud deployment; locally the guarantee is your disk.</div>
  </div>

  <!-- 12 · THE FLOW -->
  <div class="slide bg-alt" :class="{ active: current === 12 }">
    <span class="caption animate-in">How it composes</span>
    <h1 class="h1 animate-in mt-md">Private perimeter,<br>public passport</h1>
    <div class="divider animate-in"></div>
    <div class="arrow-flow animate-in">
      <div class="step">IronClaw · enclave / local</div><span class="arr">→</span>
      <div class="step">ERC-8004 passport</div><span class="arr">→</span>
      <div class="step">ERC-8004 feedback</div><span class="arr">→</span>
      <div class="step dim">[advanced] TEE validation</div>
    </div>
    <p class="body animate-in mt-lg" style="max-width: 1200px;">The passport declares <span class="text-emphasis">boundaries</span> and endpoints, not data. The human's data stays inside the perimeter. The runtime chain and the passport chain do not have to coincide.</p>
    <div class="notes" :class="{ visible: notesVisible && current === 12 }">Separating the layers is what makes the architecture verifiable rather than merely declared. The passport contains nothing personal: agent name, description, endpoint, trust models. TEE validation (the enclave produces an attestation, a validator verifies it, the verdict goes on-chain) is the advanced step: I mention it but do not demonstrate it.</div>
  </div>

  <!-- 13 · DEMO -->
  <div class="slide" :class="{ active: current === 13 }">
    <span class="caption animate-in">Demo · 8 minutes</span>
    <h2 class="h2 animate-in mt-md">Registering an agent on a testnet, live</h2>
    <div class="divider animate-in"></div>
    <pre class="code animate-in"><span class="c"># 1. local agent, no account</span>
ironclaw onboard && ironclaw serve

<span class="c"># 2. identity and boundaries (files in the workspace)</span>
IDENTITY.md  SOUL.md  AGENTS.md   <span class="k">+ allowed_hosts</span>

<span class="c"># 3. registration file (no personal data)</span>
{ "name": "...", "services": [{ "name": "web", "endpoint": "..." }],
  "supportedTrust": ["reputation"], "registrations": [...] }

<span class="c"># 4. mint on Base Sepolia from 8004scan.io/create, then:</span>
curl https://api.8004scan.io/api/v1/agents/84532/<span class="k">&lt;agentId&gt;</span></pre>
    <div class="notes" :class="{ visible: notesVisible && current === 13 }">Demo with a recorded fallback (video) if the venue's network does not cooperate. I show: the JSON that ends up in the clear on-chain (to show what is public and what is not), the transaction on the testnet (free gas), the agent page on 8004scan, and feedback left by a second wallet. Estimated time 8 minutes.</div>
  </div>

  <!-- 14 · GUARANTEES VS RHETORIC -->
  <div class="slide bg-alt" :class="{ active: current === 14 }">
    <span class="caption animate-in">Guarantees vs rhetoric · what it does NOT solve</span>
    <h2 class="h2 animate-in mt-md">The Panopticon works only if the watcher knows what they are watching</h2>
    <div class="divider animate-in"></div>
    <ul class="bullet-list animate-in" style="columns: 2; column-gap: var(--s-xl);">
      <li><b>TEE:</b> proves that a workload ran, not that the output is correct. And do you trust Intel?</li>
      <li><b>Reputation:</b> gameable. Sybil, paid feedback, empty agents. 549k ≠ 549k good ones.</li>
      <li><b>HTTPS metadata:</b> mutable. Only data-URI or IPFS are truly immutable.</li>
      <li><b>Wallet:</b> the passport is pseudonymous, not anonymous. The operator is linkable.</li>
      <li><b>Validators:</b> potential new gatekeepers. Who validates the validators?</li>
      <li><b>Operator ≠ agent:</b> the registry says who the agent is, not who is legally answerable.</li>
    </ul>
    <div class="notes" :class="{ visible: notesVisible && current === 14 }">A slide for the e-privacy audience, who rightly distrusts. Each point is a real limit. Agent transparency must not become "verifiable AI" rhetoric. The value is not automatic trust but readability: you can check, if you know what to look for. And the passport's pseudonymity is a design choice that has a cost for the human operator.</div>
  </div>

  <!-- 15 · AI ACT -->
  <div class="slide" :class="{ active: current === 15 }">
    <span class="caption animate-in">AI Act · a hook, not compliance</span>
    <h2 class="h2 animate-in mt-md">Public registries as <span class="text-emphasis">technical means</span></h2>
    <div class="divider animate-in"></div>
    <div class="grid-3 animate-in">
      <div class="card"><div class="label">Transparency</div><div class="title">Who the agent is</div><div class="text">Public identity, provider, endpoint, declared purpose. Machine-readable.</div></div>
      <div class="card"><div class="label">Event logging</div><div class="title">What it did</div><div class="text">On-chain feedback and validations: a log that does not belong to the provider.</div></div>
      <div class="card"><div class="label">Human oversight</div><div class="title">Who decides</div><div class="text">Allowlist, DRY_RUN, human gate on irreversible actions: control stays outside the model.</div></div>
    </div>
    <p class="caption animate-in mt-md">Neither tool "makes agents compliant." They make demonstrable what in other cases is only declared.</p>
    <div class="notes" :class="{ visible: notesVisible && current === 15 }">Careful: I do not mean that ERC-8004 or IronClaw are compliance tools. The AI Act imposes obligations on those who produce and deploy; these tools make some of those obligations verifiable by third parties instead of self-certified. It is the difference between "we have a log" and "the log is readable by those who do not trust us."</div>
  </div>

  <!-- 16 · SCHOOL -->
  <div class="slide bg-alt" :class="{ active: current === 16 }">
    <span class="caption animate-in">School · from lesson to exercise</span>
    <h1 class="h1 animate-in mt-md">The sealed student,<br>the observed agent</h1>
    <div class="divider animate-in"></div>
    <div class="grid-2 animate-in" style="align-items: stretch;">
      <div class="card card-strong"><div class="label">What to protect</div><div class="text">The student's data does not leave the perimeter: local model or enclave, vault, allowlist declared by the teacher.</div></div>
      <div class="card card-strong"><div class="label">What to expose</div><div class="text">The agent the student builds has a public passport: what it can do, what it cannot do, what others say.</div></div>
    </div>
    <p class="body animate-in mt-md"><a href="https://itch.io/jilt" target="_blank" style="color:inherit;text-decoration:underline;text-decoration-color:var(--c-primary);">The exercise</a>: build an agent, declare its boundaries, register it, have a classmate leave feedback. <span class="text-emphasis">The inverted Panopticon as literacy.</span></p>
    <div class="notes" :class="{ visible: notesVisible && current === 16 }">Link to the theme: do not expel AI from school, but make it a readable technical environment. This is module 07 of my course (itch.io/jilt): students do not use an agent, they build one and publicly declare its boundaries. They learn the difference between promise and architecture by doing it.</div>
  </div>

  <!-- 17 · TAKEAWAY -->
  <div class="slide" :class="{ active: current === 17 }">
    <span class="caption animate-in">Takeaway</span>
    <h1 class="hero animate-in mt-md" style="font-size: 80px;">The trustless agent<br>does not ask for trust.<br><span class="text-emphasis">It lets itself be observed.</span></h1>
    <div class="divider animate-in"></div>
    <p class="h3 animate-in" style="color: var(--c-text-secondary);">We do not. And that is the asymmetry to defend.</p>
    <div class="notes" :class="{ visible: notesVisible && current === 17 }">Closing. Answer to the title question: AI's homework is done by the servant, and the servant must be put in the glass cell. The human stays outside the tower. If we manage to keep the two things separate, delegation does not become servitude.</div>
  </div>

  <!-- 18 · CONTACTS -->
  <div class="slide bg-alt" :class="{ active: current === 18 }">
    <span class="caption animate-in">Resources · all under MIT license</span>
    <h2 class="h2 animate-in mt-md">Thank you</h2>
    <div class="divider animate-in"></div>
    <div class="grid-2 animate-in">
      <ul class="bullet-list">
         <li><b>The game:</b> <a href="https://jilt.itch.io/VespR" target="_blank">jilt.itch.io/VespR</a> · build privacy-preserving skills for IronClaw on <a href="https://near.ai" target="_blank">NEAR AI</a></li>
        <li><b>Standard:</b> <a href="https://eips.ethereum.org/EIPS/eip-8004" target="_blank">eips.ethereum.org/EIPS/eip-8004</a></li>
        <li><b>Explorer:</b> <a href="https://8004scan.io/" target="_blank">8004scan.io</a> · <a href="https://best-practices.8004scan.io/" target="_blank">best-practices</a></li>
      </ul>
      <ul class="bullet-list">
        <li><b>Runtime:</b> <a href="https://docs.ironclaw.com/" target="_blank">docs.ironclaw.com</a> · <a href="https://github.com/nearai/ironclaw" target="_blank">github.com/nearai/ironclaw</a></li>
        <li><b>Contact:</b> <a href="mailto:jilt@jeeltcraft.com">jilt@jeeltcraft.com</a></li>
        <li><b>These slides:</b> <a href="https://jeeltcraft.com/#eprivacy-en" target="_blank">jeeltcraft.com/#eprivacy-en</a></li>
      </ul>
    </div>
    <div class="notes" :class="{ visible: notesVisible && current === 18 }">Material and recording can be released under a free license, as requested by the CFP. Available for Q&A: the hard questions expected are about Intel/TEE as a trust anchor, Sybil in reputation, and "why a blockchain." Answers are in the preparation sheet.</div>
  </div>

    <div class="nav-bar">
      <button class="nav-btn" @click.stop="prev">← Prev</button>
      <span class="nav-counter">{{ current + 1 }} / {{ total }}</span>
      <div class="nav-progress"><div class="nav-progress-fill" :style="{ width: ((current + 1) / total * 100) + '%' }"></div></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits<{
  (e: 'navigate', page: 'home'): void
}>()

const total = 19
const current = ref(0)
const notesVisible = ref(false)

const show = (n: number) => {
  current.value = Math.max(0, Math.min(n, total - 1))
}
const next = () => show(current.value + 1)
const prev = () => show(current.value - 1)

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next() }
  if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
  if (e.key === 'n' || e.key === 'N') notesVisible.value = !notesVisible.value
  if (e.key === 'Escape') window.open('https://itch.io/jilt', '_blank')
}

const onDeckClick = (e: MouseEvent) => {
  const t = e.target as HTMLElement
  if (t.closest('a') || t.closest('button')) return
  if (e.clientX > window.innerWidth / 2) next(); else prev()
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<style scoped>
    .deck {
      --c-bg: #050505;
      --c-bg-alt: #111111;
      --c-bg-card: #181818;
      --c-surface: #1f1f1f;
      --c-border: rgba(255,255,255,0.12);
      --c-border-strong: rgba(255,255,255,0.35);

      --c-primary: rgb(69, 64, 228);
      --c-primary-dim: rgba(69,64,228,0.16);
      --c-accent: #ffb800;
      --c-accent-dim: rgba(255,184,0,0.12);
      --c-danger: #ff1b1c;
      --c-success: #1ecf6b;

      --c-text: #f5f5f5;
      --c-text-secondary: #b3b3b3;
      --c-text-muted: #8a8a8a;

      --f-hero: 92px;
      --f-h1: 60px;
      --f-h2: 44px;
      --f-h3: 34px;
      --f-body: 28px;
      --f-small: 22px;
      --f-caption: 18px;

      --font-display: "Space Grotesk", "Inter", system-ui, sans-serif;
      --font-sans: "Inter", system-ui, sans-serif;
      --font-mono: "IBM Plex Mono", ui-monospace, Menlo, monospace;

      --s-xs: 8px; --s-sm: 16px; --s-md: 32px; --s-lg: 48px; --s-xl: 64px; --s-2xl: 96px;
      --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
      --duration-enter: 0.6s;
    }
    .deck { position: fixed; inset: 0; z-index: 1000; overflow: hidden; background: var(--c-bg); color: var(--c-text); font-family: var(--font-sans); }
    .deck * { box-sizing: border-box; margin: 0; padding: 0; }
    .exit-btn { position: fixed; top: 20px; right: 28px; z-index: 300; background: rgba(5,5,5,0.7); border: 1px solid var(--c-border); color: var(--c-text-secondary); padding: 8px 14px; font-family: var(--font-mono); font-size: 13px; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; opacity: 0; transition: opacity 0.3s; }
    .deck:hover .exit-btn { opacity: 1; }
    .exit-btn:hover { border-color: var(--c-accent); color: var(--c-text); }
    .slide {
      position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center;
      padding: 80px 110px; opacity: 0; pointer-events: none; transition: opacity 0.5s var(--ease-out);
      background: var(--c-bg);
    }
    .slide.active { opacity: 1; pointer-events: auto; }
    .slide.active .animate-in { animation: slideUp var(--duration-enter) var(--ease-out) both; }
    .slide.active .animate-in:nth-child(1) { animation-delay: 0s; }
    .slide.active .animate-in:nth-child(2) { animation-delay: 0.08s; }
    .slide.active .animate-in:nth-child(3) { animation-delay: 0.16s; }
    .slide.active .animate-in:nth-child(4) { animation-delay: 0.24s; }
    .slide.active .animate-in:nth-child(5) { animation-delay: 0.32s; }
    .slide.active .animate-in:nth-child(6) { animation-delay: 0.4s; }
    .slide.active .animate-in:nth-child(7) { animation-delay: 0.48s; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }

    .hero { font-family: var(--font-display); font-size: var(--f-hero); font-weight: 700; letter-spacing: -3px; line-height: 1.02; }
    .h1 { font-family: var(--font-display); font-size: var(--f-h1); font-weight: 700; letter-spacing: -2px; line-height: 1.08; }
    .h2 { font-family: var(--font-display); font-size: var(--f-h2); font-weight: 700; letter-spacing: -1px; line-height: 1.15; }
    .h3 { font-family: var(--font-display); font-size: var(--f-h3); font-weight: 500; line-height: 1.3; }
    .body { font-size: var(--f-body); line-height: 1.5; color: var(--c-text-secondary); }
    .small { font-size: var(--f-small); line-height: 1.5; color: var(--c-text-secondary); }
    .caption { font-family: var(--font-mono); font-size: var(--f-caption); color: var(--c-text-muted); letter-spacing: 3px; text-transform: uppercase; }
    .mono { font-family: var(--font-mono); }
    .text-primary { color: var(--c-primary); }
    .text-accent { color: var(--c-accent); }
    .text-muted { color: var(--c-text-muted); }
    .text-danger { color: var(--c-danger); }
    .text-emphasis { color: var(--c-accent); font-weight: 700; }
    .mt { margin-top: var(--s-sm); } .mt-md { margin-top: var(--s-md); } .mt-lg { margin-top: var(--s-lg); }

    .flex { display: flex; } .flex-col { flex-direction: column; } .items-center { align-items: center; }
    .justify-between { justify-content: space-between; } .gap-sm { gap: var(--s-sm); } .gap-md { gap: var(--s-md); } .gap-lg { gap: var(--s-lg); }
    .flex-1 { flex: 1; } .w-full { width: 100%; } .text-center { text-align: center; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-lg); align-items: center; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--s-md); }
    .grid-2 > *, .grid-3 > *, .grid-4 > * { min-width: 0; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--s-md); }

    .card { background: var(--c-bg-card); border: 1px solid var(--c-border); padding: var(--s-md) var(--s-lg); }
    .card-strong { border-color: var(--c-border-strong); }
    .card .label { font-family: var(--font-mono); font-size: var(--f-caption); color: var(--c-accent); letter-spacing: 2px; text-transform: uppercase; margin-bottom: var(--s-xs); }
    .card .title { font-family: var(--font-display); font-size: var(--f-h3); font-weight: 500; line-height: 1.2; }
    .card .text { font-size: var(--f-small); color: var(--c-text-secondary); margin-top: var(--s-xs); line-height: 1.45; }

    .metric-card { text-align: center; padding: var(--s-md); border: 1px solid var(--c-border); background: var(--c-bg-card); }
    .metric-value { font-family: var(--font-display); font-size: 68px; font-weight: 700; color: var(--c-accent); letter-spacing: -2px; line-height: 1; }
    .metric-label { font-size: var(--f-small); color: var(--c-text-muted); margin-top: var(--s-xs); }

    .divider { width: 72px; height: 3px; background: var(--c-primary); margin: var(--s-md) 0; }

    .bullet-list { list-style: none; }
    .bullet-list li { padding: 14px 0 14px var(--s-md); position: relative; font-size: var(--f-body); color: var(--c-text-secondary); border-bottom: 1px solid var(--c-border); }
    .bullet-list li:last-child { border-bottom: none; }
    .bullet-list li::before { content: ''; position: absolute; left: 0; top: 50%; width: 10px; height: 10px; background: var(--c-primary); transform: translateY(-50%); }
    .bullet-list li b { color: var(--c-text); font-weight: 600; }
    .slide a { color: var(--c-text); text-decoration: underline; text-decoration-color: var(--c-primary); text-underline-offset: 4px; }
    .slide a:hover { color: var(--c-accent); }

    .comparison-table { width: 100%; border-collapse: collapse; }
    .comparison-table th { text-align: left; padding: var(--s-sm) var(--s-md); font-family: var(--font-mono); font-size: var(--f-caption); letter-spacing: 2px; text-transform: uppercase; color: var(--c-text-muted); border-bottom: 1px solid var(--c-border-strong); }
    .comparison-table td { padding: var(--s-sm) var(--s-md); font-size: var(--f-small); border-bottom: 1px solid var(--c-border); color: var(--c-text-secondary); }
    .comparison-table td:first-child { color: var(--c-text); font-weight: 600; }
    .check { color: var(--c-success); font-weight: 700; } .cross { color: var(--c-danger); }

    .quote-block { position: relative; padding: var(--s-md) var(--s-lg); border-left: 3px solid var(--c-accent); background: var(--c-bg-card); font-family: var(--font-display); font-size: var(--f-h3); line-height: 1.35; color: var(--c-text); }
    .quote-block cite { display: block; margin-top: var(--s-sm); font-family: var(--font-mono); font-style: normal; font-size: var(--f-caption); color: var(--c-text-muted); letter-spacing: 2px; text-transform: uppercase; }

    .code { font-family: var(--font-mono); font-size: 20px; line-height: 1.6; background: var(--c-bg-card); border: 1px solid var(--c-border); padding: var(--s-md); color: var(--c-text-secondary); white-space: pre-wrap; overflow-wrap: anywhere; margin: 0; }
    .code .k { color: var(--c-accent); } .code .c { color: var(--c-text-muted); }

    .arrow-flow { display: flex; align-items: center; gap: var(--s-sm); flex-wrap: wrap; }
    .arrow-flow .step { border: 1px solid var(--c-border-strong); padding: var(--s-sm) var(--s-md); font-family: var(--font-display); font-size: var(--f-small); color: var(--c-text); background: var(--c-bg-card); }
    .arrow-flow .step.dim { border-style: dashed; color: var(--c-text-muted); }
    .arrow-flow .arr { font-size: var(--f-body); color: var(--c-primary); }

    .img-frame { border: 1px solid var(--c-border-strong); background: var(--c-bg-alt); overflow: hidden; }
    .img-frame img { display: block; width: 100%; height: 100%; object-fit: cover; }
    .img-tall { height: 640px; }
    .img-light { background: #f4f4f4; padding: 12px; }
    .card.compact { padding: var(--s-sm) var(--s-md); }
    .bullet-list.dense li { font-size: 19px; padding: 9px 0 9px 22px; line-height: 1.35; }
    .bullet-list.dense li::before { width: 7px; height: 7px; }
    .code.dense { font-size: 16px; line-height: 1.45; padding: var(--s-sm); margin-top: var(--s-xs); }
    .img-light img { object-fit: contain; height: auto; }

    .bg-alt { background: var(--c-bg-alt); }
    .footer-tag { position: absolute; bottom: 40px; left: 110px; font-family: var(--font-mono); font-size: 14px; color: var(--c-text-muted); letter-spacing: 2px; text-transform: uppercase; }

    .nav-bar { position: fixed; bottom: 0; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center; padding: 16px 40px; background: linear-gradient(0deg, rgba(5,5,5,0.95) 0%, transparent 100%); z-index: 100; opacity: 0; transition: opacity 0.3s; }
    .deck:hover .nav-bar { opacity: 1; }
    .nav-counter { font-size: 14px; color: var(--c-text-muted); font-family: var(--font-mono); }
    .nav-progress { flex: 1; max-width: 200px; height: 3px; background: rgba(255,255,255,0.1); margin: 0 24px; }
    .nav-progress-fill { height: 100%; background: var(--c-primary); transition: width 0.3s var(--ease-out); }
    .nav-btn { background: none; border: 1px solid var(--c-border); color: var(--c-text-secondary); padding: 8px 16px; cursor: pointer; font-size: 14px; font-family: var(--font-mono); }
    .nav-btn:hover { border-color: var(--c-primary); color: var(--c-text); }

    .notes { display: none; position: fixed; bottom: 60px; left: 40px; right: 40px; background: rgba(0,0,0,0.92); border: 1px solid var(--c-border-strong); padding: 20px 24px; font-size: 16px; color: var(--c-text-secondary); line-height: 1.6; z-index: 200; max-height: 220px; overflow-y: auto; }
    .notes.visible { display: block; }
    .notes::before { content: 'SPEAKER NOTES · N to hide'; display: block; font-family: var(--font-mono); font-size: 11px; color: var(--c-text-muted); letter-spacing: 2px; margin-bottom: 8px; }

    @media print {
      .deck { position: static; overflow: visible; height: auto; }
      .slide { position: relative; inset: auto; opacity: 1; pointer-events: auto; page-break-after: always; width: 1920px; height: 1080px; break-inside: avoid; }
      .slide:last-child { page-break-after: auto; }
      .nav-bar, .notes, .exit-btn { display: none !important; }
      .animate-in { animation: none !important; opacity: 1 !important; transform: none !important; }
    }
  </style>
