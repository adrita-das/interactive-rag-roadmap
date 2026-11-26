import { t } from "./i18n.js";


const topics = [
  { key: "rag", icon: "📚" },
  { key: "chunk", icon: "✂️" },
  { key: "token", icon: "🔤" },
  { key: "temp", icon: "🌡️" },
  { key: "embed", icon: "🧭" },
  { key: "qdrant", icon: "🗄️" },
  { key: "cohere", icon: "🤖" },
  { key: "rerank", icon: "🏅" },
  { key: "cite", icon: "🔗" },
  { key: "langchain", icon: "⛓️" },
  { key: "pipeline", icon: "🚀" },
];

const stepKeys = ["why", "what", "try", "how"];
const techs = ["RAG", "LangChain", "Chunking", "Token & Tokenization", "Temperature", "Cohere", "Qdrant", "Reranking", "Citations"];

const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");

// ---------- state ----------
const S = { rag: 0, tok: "Refunds are accepted within seven days.", chunk: 110, ov: 25, emb: 0, q: 0, k: 2, rr: 0, temp: 3, cite: 0, pipe: -1 };
let cur = null;
let step = 0;

// ---------- teaching data (made up, so the report works offline) ----------
const SIM = [[1, .9, .6, .1], [.9, 1, .55, .08], [.6, .55, 1, .12], [.1, .08, .12, 1]];
const VEC = ["[0.82, -0.14, 0.37, …]", "[0.79, -0.10, 0.41, …]", "[0.55, 0.30, 0.12, …]", "[-0.20, 0.91, -0.33, …]"];
const SC = [[.92, .31, .18, .10], [.28, .90, .15, .22], [.20, .17, .88, .12]];
const LOGITS = [2, 1.5, 1, 0.5]; // temperature demo uses real softmax math

// ---------- Python snippets (simplified; check names against current docs) ----------
const CODE = {
  rag: `chunks = split(load("policy.pdf"))   # prepare once
store(chunks)

best = search(question)               # for every question
answer = ai(question, context=best)`,
  token: `import cohere
co = cohere.ClientV2("YOUR_API_KEY")

res = co.tokenize(
    text="Refunds are accepted within seven days.",
    model="command-r-plus-08-2024",
)
print(len(res.tokens))   # how many tokens`,
  chunk: `from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50,
)

chunks = splitter.split_documents(docs)`,
  embed: `import cohere
import numpy as np

co = cohere.ClientV2(api_key="YOUR_API_KEY")

# get the embeddings
phrases = ["i love soup", "soup is my favorite", "london is far away"]

model = "embed-v5.0-pro"
input_type = "search_query"

res = co.embed(
    texts=phrases,
    model=model,
    input_type=input_type,
    output_dimension=1024,
    embedding_types=["float"],
)

soup1, soup2, london = res.embeddings.float


# compare them
def calculate_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))


print(
    f"For the following sentences:\\n1: {phrases[0]}\\n2: {phrases[1]}\\n3: The similarity score is: {calculate_similarity(soup1, soup2):.2f}\\n"
)
print(
    f"For the following sentences:\\n1: {phrases[0]}\\n2: {phrases[2]}\\n3: The similarity score is: {calculate_similarity(soup1, london):.2f}"
)`,
  qdrant: `from qdrant_client import QdrantClient

client = QdrantClient(url="YOUR_URL", api_key="YOUR_KEY")

hits = client.query_points(
    collection_name="docs",
    query=question_vector,
    limit=10,
).points`,
  rerank: `res = co.rerank(
    model="rerank-v3.5",
    query=question,
    documents=[h.payload["text"] for h in hits],
    top_n=3,
)
for r in res.results:
    print(r.index, r.relevance_score)`,
  temp: `res = co.chat(
    model="command-r-plus-08-2024",
    messages=[{"role": "user", "content": question}],
    temperature=0.2,   # standard = 0.7
)`,
  cite: `res = co.chat(
    model="command-r-plus-08-2024",
    messages=[{"role": "user", "content": question}],
    documents=[{"data": {"title": c.title, "text": c.text}} for c in best],
    temperature=0.7,
)
print(res.message.content[0].text)
for c in res.message.citations:
    print(c.text, c.sources)   # which chunk supports which words`,
  pipeline: `def ask(question):
    vector = embed(question)                 # Cohere Embed
    hits = qdrant_search(vector, limit=10)   # Qdrant
    best = rerank(question, hits, top_n=3)   # Cohere Rerank
    return llm(question, documents=best)     # Command + citations

# Streamlit button
if st.button("Ask"):
    st.write(ask(question))`,
};

// ---------- helpers ----------
const btn = (act, val, label, on) =>
  `<button data-act="${act}" data-val="${val}" class="btn btn-sm justify-start ${
    on ? "btn-info text-slate-950 font-semibold" : "btn-ghost border border-white/25 text-white/85 hover:bg-white/10"
  }">${label}</button>`;

const bar = (label, pct, hot, dim) => `
  <div class="mb-2 ${dim ? "opacity-40" : ""}">
    <div class="flex justify-between text-xs mb-1"><span>${label}</span><span>${pct}%</span></div>
    <progress class="progress ${hot ? "progress-info" : "progress-warning"} w-full" value="${pct}" max="100"></progress>
  </div>`;

// tokens (rough approximation)
function tokenOut() {
  const parts = S.tok.match(/[\u0980-\u09FF]+|[A-Za-z0-9]+|[^\sA-Za-z0-9\u0980-\u09FF]/g) || [];
  const toks = [];
  for (const p of parts) {
    const size = /[\u0980-\u09FF]/.test(p) ? 3 : 5;
    for (let i = 0; i < p.length; i += size) toks.push(p.slice(i, i + size));
  }
  const colors = ["bg-info/25", "bg-success/25", "bg-warning/25", "bg-secondary/25"];
  const pct = Math.min(100, Math.round((toks.length / 40) * 100));
  return `
    <p class="text-sm mb-2"><b class="text-info text-lg">${toks.length}</b> ${t("token_cnt")}</p>
    <div class="leading-9 mb-3">${toks.map((k, i) => `<span class="${colors[i % 4]} rounded px-1 mr-1 inline-block">${esc(k)}</span>`).join("")}</div>
    <p class="text-xs opacity-60 mb-1">${t("token_budget")}</p>
    <progress class="progress ${pct >= 100 ? "progress-error" : "progress-info"} w-full" value="${pct}" max="100"></progress>
    <p class="text-xs opacity-50 mt-3">${t("token_note")}</p>`;
}

// chunks with overlap
function makeChunks(text, size, overlap) {
  const words = text.split(" ");
  const ov = Math.min(overlap, Math.floor(size / 2));
  const len = (a) => a.join(" ").length;
  const out = [];
  let cur = [];
  let curOv = 0;
  for (const w of words) {
    if (cur.length > curOv && len([...cur, w]) > size) {
      out.push({ w: cur, ov: curOv });
      const tail = [];
      for (let i = cur.length - 1; i >= 0; i--) {
        if (len([cur[i], ...tail]) > ov) break;
        tail.unshift(cur[i]);
      }
      cur = tail;
      curOv = tail.length;
    }
    cur.push(w);
  }
  if (cur.length > curOv) out.push({ w: cur, ov: curOv });
  return out;
}

function chunkOut() {
  const chunks = makeChunks(t("chunk_sample"), S.chunk, S.ov);
  return `
    <p class="text-sm mb-2"><b class="text-info text-lg">${chunks.length}</b> ${t("chunk_count")}</p>
    ${chunks.map((c, i) => `
      <div class="rounded-lg bg-white/5 p-2 mb-2 text-sm">
        <span class="badge badge-info badge-sm mr-2">${i + 1}</span>${
          c.ov ? `<span class="underline decoration-warning decoration-2">${c.w.slice(0, c.ov).join(" ")}</span> ` : ""
        }${c.w.slice(c.ov).join(" ")}
      </div>`).join("")}
    <p class="text-xs opacity-50 mt-2">${t("chunk_note")}</p>`;
}

// temperature (real softmax)
function tempOut() {
  const T = Math.max(0.05, S.temp / 10);
  const ex = LOGITS.map((l) => Math.exp((l - LOGITS[0]) / T));
  const sum = ex.reduce((a, b) => a + b, 0);
  const zone = S.temp <= 3 ? "temp_low" : S.temp <= 7 ? "temp_mid" : "temp_high";
  return `
    <p class="text-sm opacity-70 mb-3">${t("temp_next")}</p>
    ${ex.map((e, i) => bar(t("w" + (i + 1)), Math.round((e / sum) * 100), i === 0)).join("")}
    <p class="text-sm mt-3 rounded-lg bg-white/5 p-3">${t(zone)}</p>`;
}

// ---------- the interactive demos ----------
const DEMOS = {
  rag: () => {
    const isRag = S.rag === 1;
    return `
      <div class="rounded-lg bg-white/5 border border-white/10 p-3 mb-4">
        <p class="text-xs uppercase tracking-wider text-info font-semibold mb-1">📌 ${t("rag_ex_label")}</p>
        <p class="text-xs opacity-75 mb-2">${t("rag_ex_ctx")}</p>
        <p class="text-sm font-semibold">❓ ${t("rag_q")}</p>
      </div>

      <div class="flex flex-wrap gap-2 mb-3">
        ${btn("rag", 0, t("rag_off"), !isRag)}
        ${btn("rag", 1, t("rag_on"), isRag)}
      </div>

      ${isRag ? `
        <div class="rounded-lg bg-info/10 border border-info/30 p-3 mb-3 text-xs">
          📄 ${t("rag_doc_hit")}
        </div>` : ""}

      <div class="rounded-lg p-4 mb-3 ${
        isRag ? "bg-success/15 border border-success/40" : "bg-error/10 border border-error/30"
      }">
        ${isRag ? "✅" : "🤔"} ${t(isRag ? "rag_a_on" : "rag_a_off")}
      </div>

      <div class="rounded-lg bg-white/5 border border-white/10 p-3 text-xs leading-relaxed opacity-85">
        💡 ${t(isRag ? "rag_exp_on" : "rag_exp_off")}
      </div>
    `;
  },

  chunk: () => `
    <label class="text-sm">${t("chunk_label")}: <b id="chunk-val">${S.chunk}</b> ${t("chars")}</label>
    <input type="range" min="60" max="200" value="${S.chunk}" data-act="chunk" class="range range-info range-sm my-2" />
    <label class="text-sm">${t("chunk_ov_label")}: <b id="ov-val">${S.ov}</b> ${t("chars")}</label>
    <input type="range" min="0" max="40" value="${S.ov}" data-act="ov" class="range range-warning range-sm my-2 mb-4" />
    <div id="chunk-out">${chunkOut()}</div>`,

  token: () => `
    <label class="text-sm">${t("token_label")}</label>
    <textarea
      data-act="tok"
      rows="2"
      class="textarea textarea-info w-full my-2 bg-slate-950 text-white placeholder:text-slate-400"
    >${esc(S.tok)}</textarea>
    <div id="tok-out">${tokenOut()}</div>`,

  embed: () => {
    const i = S.emb;
    return `
      <div class="grid gap-2 mb-4">${[1, 2, 3, 4].map((n, k) => btn("emb", k, t("e" + n), i === k)).join("")}</div>
      <p class="text-xs opacity-60 mb-1">Vector</p>
      <code class="block bg-black/40 rounded p-2 text-sm mb-4 text-info">${VEC[i]}</code>
      ${[0, 1, 2, 3].filter((k) => k !== i).map((k) => bar(t("e" + (k + 1)), Math.round(SIM[i][k] * 100), SIM[i][k] > 0.5)).join("")}`;
  },

  qdrant: () => {
    const sc = SC[S.q];
    const order = [0, 1, 2, 3].sort((a, b) => sc[b] - sc[a]);
    return `
      <div class="flex flex-wrap gap-2 mb-3">${[1, 2, 3].map((n, k) => btn("q", k, t("q" + n), S.q === k)).join("")}</div>
      <div class="flex flex-wrap items-center gap-2 mb-4 text-sm">
        <span>${t("qdrant_k")}:</span>${[1, 2, 3, 4].map((n) => btn("k", n, n, S.k === n)).join("")}
      </div>
      ${order.map((k, r) => bar((r < S.k ? "✅ " : "") + t("d" + (k + 1)), Math.round(sc[k] * 100), r < S.k, r >= S.k)).join("")}`;
  },

  rerank: () => {
    const sc = S.rr ? [55, 95, 5] : [81, 79, 40];
    const order = [0, 1, 2].sort((a, b) => sc[b] - sc[a]);
    return `
      <p class="text-sm opacity-70 mb-3">❓ ${t("rr_q")}</p>
      <div class="flex flex-wrap gap-2 mb-4">${btn("rr", 0, t("rr_off"), !S.rr)}${btn("rr", 1, t("rr_on"), !!S.rr)}</div>
      ${order.map((k, r) => bar((r === 0 ? "🏆 " : "") + t("rr_d" + (k + 1)), sc[k], r === 0)).join("")}
      <p class="text-sm mt-3 rounded-lg p-3 ${S.rr ? "bg-success/15" : "bg-warning/10"}">${t(S.rr ? "rr_note_on" : "rr_note_off")}</p>`;
  },

  temp: () => `
    <label class="text-sm">${t("temp_label")}: <b id="temp-val">${(S.temp / 10).toFixed(1)}</b></label>
    <input type="range" min="0" max="10" value="${S.temp}" data-act="temp" class="range range-info range-sm my-3" />
    <div id="temp-out">${tempOut()}</div>`,

  cite: () => `
    <p class="text-sm opacity-70 mb-3">${t("cite_hint")}</p>
    <div class="rounded-lg bg-white/5 p-4 mb-4 leading-9">
      ${[1, 2].map((n) => `${t("cite_a" + n)} <button data-act="cite" data-val="${n}" class="btn btn-xs ${S.cite === n ? "btn-info" : "btn-outline"}">[${n}]</button> `).join("")}
    </div>
    ${S.cite ? `
      <div class="rounded-lg border border-success/40 bg-success/10 p-4">
        <p class="text-xs text-success mb-1">📄 ${t("src" + S.cite + "_name")}</p>
        <p class="text-sm">"${t("src" + S.cite + "_text")}"</p>
      </div>` : ""}`,

  pipeline: () => `
    <div class="flex flex-wrap gap-2 mb-3">${[1, 2, 3].map((n, k) => btn("q", k, t("q" + n), S.q === k)).join("")}</div>
    <button data-act="run" class="btn btn-sm btn-success mb-4">▶ ${t("run")}</button>
    <div class="flex flex-wrap items-center gap-2">
      ${[1, 2, 3, 4, 5].map((n, k) => (k ? '<span class="opacity-40">→</span>' : "") +
        `<span class="badge badge-lg ${S.pipe >= k ? "badge-info" : "badge-ghost"} transition">${t("ps" + n)}</span>`).join("")}
    </div>
    ${S.pipe >= 4 ? `
      <div class="rounded-lg bg-success/15 border border-success/40 p-4 mt-4">
        ✅ ${t("a" + (S.q + 1))}
        <span class="badge badge-ghost badge-sm ml-1">📄 ${t("s" + (S.q + 1))}</span>
      </div>` : ""}`,
};

// ---------- home ----------
function renderHome() {
  $("#badges").innerHTML = techs.map((x) => `<span class="badge badge-outline badge-lg">${x}</span>`).join("");
  $("#cards").innerHTML = topics
    .map((x, i) => `
      <div data-topic="${x.key}" class="rounded-2xl border border-info/30 bg-white/5 backdrop-blur p-5 cursor-pointer transition hover:-translate-y-1 hover:shadow-lg hover:shadow-info/20">
        <div class="flex justify-between items-center mb-3">
          <span class="badge badge-info badge-soft">${i + 1}</span>
          <span class="text-2xl">${x.icon}</span>
        </div>
        <h3 class="font-bold text-lg">${t(x.key + "_title")}</h3>
        <p class="text-sm opacity-70 mt-1">${t(x.key + "_desc")}</p>
      </div>`)
    .join("");
}

// ---------- popup ----------

function renderModal() {
  if (!cur) return;

  const s = stepKeys[step];
  const last = step === stepKeys.length - 1;

  const dots = stepKeys
    .map(
      (_, i) => `${i ? '<div class="h-px flex-1 bg-white/15"></div>' : ""}
        <button
          data-act="go"
          data-val="${i}"
          class="w-8 h-8 rounded-full text-sm ${
            i === step ? "bg-info text-black" : "bg-white/10"
          }"
        >${i + 1}</button>`
    )
    .join("");

  // ---------- Single-page topics ----------
  const singleTopics = ["cohere", "langchain", "pipeline"];

  const singleUrls = {
    cohere: "https://cohere.com/",
    langchain: "https://docs.langchain.com/oss/python/langchain/overview",
  };

  const isSingle = singleTopics.includes(cur);

  // ---------- Reusable resource card ----------
  const resourceCard = (label, links) => `
    <div class="mt-4 rounded-xl bg-info/10 border border-info/30 p-3 text-sm ${
      links.length > 1 ? "space-y-3" : ""
    }">
      <p class="text-xs uppercase tracking-wider text-info font-semibold mb-2">
        ${label}
      </p>

      ${links
        .map(
          (link, index) => `
            <div ${index ? 'class="border-t border-info/15 pt-3"' : ""}>
              <a
                href="${link.url}"
                target="_blank"
                rel="noopener noreferrer"
                class="link link-info font-semibold block"
              >${t(link.titleKey)} ↗</a>

              <p class="text-xs opacity-75 mt-1">
                ${t(link.noteKey)}
              </p>
            </div>`
        )
        .join("")}
    </div>`;

  // ---------- Single-page content ----------
  const singleTopicView = (prefix) => {
    const isPipeline = prefix === "pipeline";

    const whyHeading = isPipeline
      ? t("pipeline_why_title")
      : t("step_why");

    const whatHeading = isPipeline
      ? t("pipeline_what_title")
      : t("step_what");

    // ---------- Learning resources ----------
    const learningResources = isPipeline
      ? `
        <div class="mt-4 rounded-xl bg-info/10 border border-info/30 p-3 text-sm space-y-3">

          <p class="text-xs uppercase tracking-wider text-info font-semibold">
            🚀 ${t("pipeline_res_label")}
          </p>

          <div>
            <a
              href="https://docs.streamlit.io/get-started"
              target="_blank"
              rel="noopener noreferrer"
              class="link link-info font-semibold block"
            >${t("pipeline_streamlit_title")} ↗</a>

            <p class="text-xs opacity-75 mt-1">
              ${t("pipeline_streamlit_note")}
            </p>
          </div>

          <div class="border-t border-info/15 pt-3">
            <a
              href="https://colab.research.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              class="link link-info font-semibold block"
            >${t("pipeline_colab_title")} ↗</a>

            <p class="text-xs opacity-75 mt-1">
              ${t("pipeline_colab_note")}
            </p>
          </div>

        </div>`
      : `
        <div class="mt-4 rounded-xl bg-info/10 border border-info/30 p-3 text-sm">

          <p class="text-xs uppercase tracking-wider text-info font-semibold mb-1">
            📘 ${t(prefix + "_res_label")}
          </p>

          <a
            href="${singleUrls[prefix]}"
            target="_blank"
            rel="noopener noreferrer"
            class="link link-info font-semibold block"
          >${t(prefix + "_res_title")} ↗</a>

          <p class="text-xs opacity-75 mt-1">
            ${t(prefix + "_res_note")}
          </p>

        </div>`;

    // ---------- Interactive Pipeline Demo ----------
    const pipelineDemo = isPipeline
      ? `
        <div class="rounded-xl bg-black/30 border border-white/10 p-4">

          <p class="text-xs uppercase tracking-wider text-info font-semibold mb-2">
            ${t("pipeline_demo_title")}
          </p>

          <p class="text-sm opacity-75 mb-4">
            ${t("pipeline_try")}
          </p>

          ${DEMOS.pipeline()}

        </div>`
      : "";

    return `
      <div class="space-y-4">

        <!-- Why -->
        <div>
          <p class="text-sm font-semibold text-info mb-2">
            ${whyHeading}
          </p>

          <p class="text-sm leading-relaxed">
            ${t(prefix + "_why")}
          </p>
        </div>

        <!-- What -->
        <div>
          <p class="text-sm font-semibold text-info mb-2">
            ${whatHeading}
          </p>

          <p class="text-sm leading-relaxed">
            ${t(prefix + "_what")}
          </p>
        </div>

        <!-- Pipeline Demo -->
        ${pipelineDemo}

        <!-- Learning Resources -->
        ${learningResources}

      </div>`;
  };

  // ---------- Main content ----------
  let content;

  if (isSingle) {
    content = singleTopicView(cur);

  } else if (s === "why" || s === "what") {

    content = `
      <p class="text-lg leading-relaxed">
        ${t(cur + "_" + s)}
      </p>`;

  } else if (s === "try") {

    content = `
      <p class="text-sm opacity-70 mb-4">
        ${t(cur + "_try")}
      </p>

      <div class="rounded-xl bg-black/30 border border-white/10 p-4">
        ${DEMOS[cur]()}
      </div>`;

  } else {

    // ---------- Learning resources ----------
    let resLink = "";

    switch (cur) {

      case "rag":
        resLink = resourceCard(`🎬 ${t("rag_res_label")}`, [
          {
            url: "https://youtu.be/_HQ2H_0Ayy0?si=LRSLRozW4vVAQrG0",
            titleKey: "rag_res_title",
            noteKey: "rag_res_note",
          },
        ]);
        break;

      case "chunk":
        resLink = resourceCard(`📘 ${t("chunk_res_label")}`, [
          {
            url: "https://docs.langchain.com/oss/python/langchain/chunking",
            titleKey: "chunk_res_title",
            noteKey: "chunk_res_note",
          },
        ]);
        break;

      case "token":
        resLink = resourceCard(`📘 ${t("token_res_label")}`, [
          {
            url: "https://docs.cohere.com/docs/tokens-and-tokenizers",
            titleKey: "token_res_title",
            noteKey: "token_res_note",
          },
        ]);
        break;

      case "temp":
        resLink = resourceCard(`🎬 ${t("temp_res_label")}`, [
          {
            url: "https://youtu.be/IWSutLJbURU?si=PJUxVhOY4k7951pe",
            titleKey: "temp_res1_title",
            noteKey: "temp_res1_note",
          },
          {
            url: "https://docs.cohere.com/docs/predictable-outputs",
            titleKey: "temp_res2_title",
            noteKey: "temp_res2_note",
          },
        ]);
        break;

      case "embed":
        resLink = resourceCard(`📘 ${t("embed_res_label")}`, [
          {
            url: "https://docs.cohere.com/docs/embeddings",
            titleKey: "embed_res_title",
            noteKey: "embed_res_note",
          },
        ]);
        break;

      case "qdrant":
        resLink = resourceCard(`📘 ${t("qdrant_res_label")}`, [
          {
            url: "https://youtu.be/gl1r1XV0SLw?si=-_fQwxk6tkP6OPeP",
            titleKey: "qdrant_res1_title",
            noteKey: "qdrant_res1_note",
          },
          {
            url: "https://docs.cohere.com/docs/qdrant-and-cohere",
            titleKey: "qdrant_res2_title",
            noteKey: "qdrant_res2_note",
          },
        ]);
        break;

      case "rerank":
        resLink = resourceCard(`🎬 ${t("rerank_res_label")}`, [
          {
            url: "https://youtu.be/K1F8BIgcoNk",
            titleKey: "rerank_res1_title",
            noteKey: "rerank_res1_note",
          },
          {
            url: "https://docs.cohere.com/docs/rerank",
            titleKey: "rerank_res2_title",
            noteKey: "rerank_res2_note",
          },
        ]);
        break;

      case "cite":
        resLink = resourceCard(`📘 ${t("cite_res_label")}`, [
          {
            url: "https://docs.cohere.com/v2/docs/rag-citations",
            titleKey: "cite_res_title",
            noteKey: "cite_res_note",
          },
        ]);
        break;
    }

    // ---------- How + Code + Tip ----------
    content = `
      <p class="mb-4">
        ${t(cur + "_how")}
      </p>

      <pre class="rounded-xl bg-black/50 border border-white/10 p-4 text-sm overflow-x-auto text-emerald-300"><code>${esc(CODE[cur])}</code></pre>

      <div class="mt-4 rounded-lg bg-warning/10 border border-warning/30 p-3 text-sm">
        💡 <b>${t("tip")}:</b>
        ${t(cur + "_tip")}
      </div>

      ${resLink}`;
  }

  // ---------- Render modal ----------
  // Cohere, LangChain and Pipeline use a single page.
  // Other topics keep the existing four-step navigation.

  $("#modal-body").innerHTML = isSingle
    ? `
      <h2 class="text-xl font-bold pr-10 mb-5">
        ${t(cur + "_title")}
      </h2>

      <div class="min-h-56">
        ${content}
      </div>

      <div class="flex justify-end items-center mt-6 pt-4 border-t border-white/10">
        <button
          data-act="finish"
          class="btn btn-sm btn-info"
        >${t("finish")}</button>
      </div>`

    : `
      <h2 class="text-xl font-bold pr-10">
        ${t(cur + "_title")}
      </h2>

      <div class="flex items-center gap-1 my-5">
        ${dots}
      </div>

      <p class="text-sm text-info font-semibold mb-3">
        ${t("step_" + s)}
      </p>

      <div class="min-h-56">
        ${content}
      </div>

      <div class="flex justify-between items-center mt-6 pt-4 border-t border-white/10">

        <button
          data-act="go"
          data-val="${step - 1}"
          class="btn btn-sm btn-ghost ${step === 0 ? "invisible" : ""}"
        >${t("back")}</button>

        <span class="text-xs opacity-50">
          ${step + 1} / ${stepKeys.length}
        </span>

        <button
          data-act="${last ? "finish" : "go"}"
          data-val="${step + 1}"
          class="btn btn-sm btn-info"
        >${t(last ? "finish" : "next")}</button>

      </div>`;
}

function runPipeline() {
  S.pipe = 0;
  renderModal();
  const iv = setInterval(() => {
    S.pipe++;
    renderModal();
    if (S.pipe >= 4) clearInterval(iv);
  }, 700);
}

// ---------- wiring ----------
export function initLearn() {
  $("#cards").addEventListener("click", (e) => {
    const card = e.target.closest("[data-topic]");
    if (!card) return;
    cur = card.dataset.topic;
    step = 0;
    $("#modal").showModal();
    renderModal();
  });

  $("#close-btn").addEventListener("click", () => $("#modal").close());

  $("#modal-body").addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.type === "range" || el.tagName === "TEXTAREA") return;
    const a = el.dataset.act;
    const v = Number(el.dataset.val);

    if (a === "go") step = v;
    else if (a === "rag") S.rag = v;
    else if (a === "emb") S.emb = v;
    else if (a === "q") { S.q = v; S.pipe = -1; }
    else if (a === "k") S.k = v;
    else if (a === "rr") S.rr = v;
    else if (a === "cite") S.cite = v;
    else if (a === "run") return runPipeline();
    else if (a === "finish") return $("#modal").close();
    renderModal();
  });

  // sliders and the text box update only their own area, so they never lose focus
  $("#modal-body").addEventListener("input", (e) => {
    const a = e.target.dataset.act;
    if (a === "chunk") {
      S.chunk = Number(e.target.value);
      $("#chunk-val").textContent = S.chunk;
      $("#chunk-out").innerHTML = chunkOut();
    } else if (a === "ov") {
      S.ov = Number(e.target.value);
      $("#ov-val").textContent = S.ov;
      $("#chunk-out").innerHTML = chunkOut();
    } else if (a === "tok") {
      S.tok = e.target.value;
      $("#tok-out").innerHTML = tokenOut();
    } else if (a === "temp") {
      S.temp = Number(e.target.value);
      $("#temp-val").textContent = (S.temp / 10).toFixed(1);
      $("#temp-out").innerHTML = tempOut();
    }
  });

  document.addEventListener("langchange", () => {
    renderHome();
    renderModal();
  });
}