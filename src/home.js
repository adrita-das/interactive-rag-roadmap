const topics = [
  { id: 1, key: "rag", done: true },
  { id: 2, key: "embed", done: false },
  { id: 3, key: "chunk", done: false },
  { id: 4, key: "qdrant", done: false },
  { id: 5, key: "cohere", done: false },
  { id: 6, key: "langchain", done: false },
  { id: 7, key: "pipeline", done: false },
  { key: "evaluation", icon: "🧪" },
];

const techs = ["RAG", "LangChain", "Chunking", "Token & Tokenization","Temperature","Cohere", "Qdrant", "Reranking", "Citations"];

export function renderHome() {
  document.getElementById("badges").innerHTML = techs
    .map((t) => `<span class="badge badge-outline badge-lg">${t}</span>`)
    .join("");

  document.getElementById("cards").innerHTML = topics
    .map((t) => {
      const style = t.done
        ? "border-info/40 bg-base-100 cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-info/20"
        : "border-dashed opacity-50";
      return `
      <div class="card border ${style} p-5 transition" data-topic="${t.key}">
        <div class="flex justify-between items-center mb-3">
          <span class="badge badge-info badge-soft">${t.id}</span>
          <span class="badge ${t.done ? "badge-success" : "badge-ghost"} badge-sm"
                data-i18n="${t.done ? "done" : "soon"}"></span>
        </div>
        <h3 class="font-bold text-lg" data-i18n="${t.key}_title"></h3>
        <p class="text-sm opacity-70 mt-1" data-i18n="${t.key}_desc"></p>
      </div>`;
    })
    .join("");

  const doneCount = topics.filter((t) => t.done).length;
  document.getElementById("progress-text").textContent = `${doneCount}/${topics.length}`;
  document.getElementById("progress-bar").value = doneCount;
}