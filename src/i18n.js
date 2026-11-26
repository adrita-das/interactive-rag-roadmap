const D = {
  // ---------- page ----------
  title: ["Learn RAG", "RAG শিখুন"],
  heading: ["Learn RAG, step by step", "ধাপে ধাপে RAG শিখুন"],
  subtitle: ["An interactive guide for beginners. No coding needed. Click a card and play with it.", "শুরুর জন্য একটি ইন্টারঅ্যাকটিভ গাইড। কোডিং জানা লাগবে না। কার্ডে ক্লিক করে নিজে করে দেখুন।"],
  btn: ["বাংলা", "English"],
  next: ["Next →", "পরবর্তী →"],
  back: ["← Back", "← পিছনে"],
  finish: ["Done ✓", "শেষ ✓"],
  tip: ["Tip", "টিপ"],
  step_why: ["Why do we need it?", "কেন দরকার?"],
  step_what: ["What is it?", "এটি কী?"],
  step_try: ["Try it yourself", "নিজে করে দেখুন"],
  step_how: ["How it looks in Python", "Python-এ কেমন দেখায়"],

  // ---------- card titles ----------

  //rag 
  rag_title: ["What is RAG?", "RAG কী?"],
  rag_desc: ["Why the AI needs your own documents to answer correctly.", "সঠিক উত্তর দিতে AI-এর কেন আপনার নিজের ডকুমেন্ট দরকার।"],
  rag_res_label: ["Learning Resource", "শেখার রিসোর্স"],


  token_title: ["Tokens & Tokenization", "টোকেন ও টোকেনাইজেশন"],
  token_desc: ["How AI reads text in small pieces, and why length costs money.", "AI কীভাবে লেখা ছোট টুকরোয় পড়ে, আর কেন দৈর্ঘ্যে খরচ বাড়ে।"],
  chunk_title: ["Chunking", "Chunking"],
  chunk_desc: ["Why we cut long documents into small, overlapping pieces.", "কেন লম্বা ডকুমেন্টকে ছোট, ওভারল্যাপ করা অংশে কাটা হয়।"],
  temp_title: ["Temperature", "টেম্পারেচার"],
  temp_desc: ["A dial between 'safe and steady' and 'creative and random'.", "'নিরাপদ ও স্থির' আর 'সৃজনশীল ও এলোমেলো'-র মাঝের একটি ডায়াল।"],
  embed_title: ["Embeddings", "Embeddings"],
  embed_desc: ["How words become numbers so a computer can understand meaning.", "কীভাবে শব্দ সংখ্যায় রূপ নেয়, যাতে কম্পিউটার অর্থ বুঝতে পারে।"],
  qdrant_title: ["Qdrant Vector Database", "Qdrant Vector Database"],
  qdrant_desc: ["Smart storage that finds the most related pieces in a blink.", "যে স্মার্ট স্টোরেজ চোখের পলকে সবচেয়ে সম্পর্কিত অংশ খুঁজে দেয়।"],
  cohere_title: ["Cohere", "Cohere"],
  cohere_desc: ["The AI service that understands, sorts and writes answers.", "যে AI সার্ভিস অর্থ বোঝে, সাজায় এবং উত্তর লেখে।"],
  rerank_title: ["Reranking", "Reranking"],
  rerank_desc: ["A second, careful check that puts the truly best piece first.", "দ্বিতীয় ও যত্নশীল যাচাই, যা সত্যিকারের সেরা অংশটি সবার আগে বসায়।"],
  cite_title: ["Citations", "Citations"],
  cite_desc: ["Showing exactly which document each answer came from.", "প্রতিটি উত্তর ঠিক কোন ডকুমেন্ট থেকে এসেছে তা দেখানো।"],
  langchain_title: ["LangChain", "LangChain"],
  langchain_desc: ["The connector that links every part together.", "যে সংযোগকারী সব অংশকে একসাথে জুড়ে দেয়।"],
  pipeline_title: ["Full Pipeline", "সম্পূর্ণ পাইপলাইন"],
  pipeline_desc: ["Watch everything work together, from question to answer.", "প্রশ্ন থেকে উত্তর পর্যন্ত সবকিছু একসাথে কাজ করতে দেখুন।"],

  // ---------- 1. RAG ----------
 rag_why: [
    "Imagine you run a small shop and a customer asks: 'Can I return a damaged item after 5 days?' A standard AI only knows general patterns from its training data—it has never seen your shop's rulebook, recent updates, or private PDFs. So instead of admitting it doesn't know or checking your files, it makes an educated guess that could cost you trust or sales.",
    "ধরুন, আপনার একটি ছোট দোকান আছে এবং একজন কাস্টমার জানতে চাইলেন: '৫ দিন পর নষ্ট পণ্য ফেরত দেওয়া যাবে কি?' সাধারণ AI শুধু তার ট্রেনিংয়ে শেখা সাধারণ তথ্য জানে—আপনার দোকানের নিয়মকানুন, সাম্প্রতিক পরিবর্তন বা আপনার ব্যক্তিগত PDF সে দেখেনি। তাই সে আপনার ফাইল না দেখেই নিজের মতো একটি আন্দাজ করে উত্তর দেয়, যা থেকে ভুল তথ্য বা বিভ্রান্তি তৈরি হতে পারে।"
  ],

  rag_what: [
    "RAG stands for Retrieval-Augmented Generation. Think of it like an open-book exam: first, the system RETRIEVES (finds) the exact matching lines from your documents; next, it AUGMENTS (adds) those lines to your question; finally, the AI GENERATES a clear answer using those real facts.",
    "RAG মানে হলো Retrieval-Augmented Generation। এটিকে একটি ওপেন-বুক পরীক্ষার মতো ভাবুন: প্রথমে সিস্টেম আপনার ডকুমেন্ট থেকে প্রাসঙ্গিক অংশ খুঁজে বের করে (Retrieval), তারপর সেই অংশগুলো প্রশ্নের সাথে যুক্ত করে (Augmentation), এবং শেষে AI সেই তথ্যের ওপর ভিত্তি করে উত্তর তৈরি করে (Generation)।"
  ],

rag_try: [
    "Follow the flow step by step using this sample shop scenario: first see what AI guesses on its own, then switch to With RAG (using a sample policy.pdf) and read the explanation below.",
    "এই নমুনা দোকানের উদাহরণটি ধাপে ধাপে দেখুন: প্রথমে শুধু AI কী আন্দাজ করে তা দেখুন, এরপর With RAG (একটি নমুনা policy.pdf ব্যবহার করে) চালু করুন এবং নিচের ব্যাখ্যা পড়ুন।"
  ],
  rag_how: [
    "In practice, RAG works in three simple steps: (1) Prepare once — split your PDFs or notes into small pieces and save them; (2) Retrieve — when a user asks a question, find the closest pieces; (3) Generate — send both the question and those pieces to the AI so it writes a grounded reply.",
    "বাস্তবে RAG তিনটি সহজ ধাপে কাজ করে: (১) একবার প্রস্তুতি — আপনার PDF বা নোট ছোট অংশে ভাগ করে সংরক্ষণ করা; (২) খুঁজে বের করা — ব্যবহারকারী প্রশ্ন করলে সবচেয়ে প্রাসঙ্গিক অংশগুলো খুঁজে নেওয়া; (৩) উত্তর তৈরি — প্রশ্ন ও খুঁজে পাওয়া অংশ দুটোই AI-কে দেওয়া, যাতে সে সঠিক তথ্যের ভিত্তিতে উত্তর লেখে।"
  ],

  rag_tip: [
    "RAG does not retrain the AI model—which saves time and money. Because the AI reads your saved documents at question time, updating or adding a PDF updates the answers right away.",
    "RAG AI মডেলকে নতুন করে ট্রেন করে না—এতে সময় ও খরচ দুটোই বাঁচে। যেহেতু প্রশ্ন করার সময় AI আপনার ডকুমেন্ট থেকে তথ্য নেয়, তাই PDF আপডেট করলেই উত্তরও সাথে সাথে আপডেট হয়ে যায়।"
  ],

  // Example & interactive flow keys
  rag_ex_label: ["Example Scenario", "উদাহরণ"],
  rag_ex_ctx: [
    "You own a shop with a file named policy.pdf. A customer messages your store on Day 5 after delivery.",
    "আপনার একটি দোকান আছে এবং policy.pdf নামে একটি ফাইল রয়েছে। ডেলিভারির ৫ দিন পর একজন কাস্টমার মেসেজ করেছেন।"
  ],
  rag_q: [
    "What is your refund policy for damaged items?",
    "নষ্ট পণ্যের ক্ষেত্রে আপনাদের রিফান্ড নীতি কী?"
  ],
  rag_off: ["Without RAG (AI alone)", "RAG ছাড়া (শুধু AI)"],
  rag_on: ["With RAG (AI + your policy.pdf)", "RAG সহ (AI + আপনার policy.pdf)"],
  rag_a_off: [
    "Usually, online or local shops accept returns within 7 to 14 days, depending on the product category… (Guessing without seeing your actual store policy)",
    "সাধারণত দোকানভেদে ৭ থেকে ১৪ দিনের মধ্যে পণ্য ফেরত নেওয়া হয়, তবে পণ্যের ধরনের ওপর নির্ভর করে… (আপনার আসল নিয়ম না দেখেই আন্দাজ)"
  ],
  rag_doc_hit: [
    "Retrieved from policy.pdf (Section 3): \"Damaged items qualify for a refund or replacement within 7 days of delivery if an unboxing video or order receipt is provided.\"",
    "policy.pdf (সেকশন ৩) থেকে পাওয়া অংশ: \"ডেলিভারির ৭ দিনের মধ্যে আনবক্সিং ভিডিও বা অর্ডার রসিদ দেখালে নষ্ট পণ্যের রিফান্ড বা রিপ্লেসমেন্ট পাওয়া যাবে।\""
  ],
  rag_a_on: [
    "Damaged items can be refunded or replaced within 7 days of delivery if you share an unboxing video or order receipt. (Source: policy.pdf, Section 3)",
    "ডেলিভারির ৭ দিনের মধ্যে আনবক্সিং ভিডিও বা অর্ডার রসিদ দেখালে নষ্ট পণ্যের রিফান্ড বা রিপ্লেসমেন্ট পাওয়া যাবে। (সূত্র: policy.pdf, সেকশন ৩)"
  ],
  rag_exp_off: [
    "Why this happened: The existing AI only used its pre-training memory. Because it never saw policy.pdf, it gave a generic guess that might not match your store's real rule.",
    "কেন এমন হলো: সাধারণ AI শুধু তার পুরনো ট্রেনিংয়ের ওপর ভিত্তি করে উত্তর দিয়েছে। সে policy.pdf দেখেনি বলে আপনার দোকানের আসল নিয়মের বদলে একটি সাধারণ অনুমান করেছে।"
  ],
  rag_exp_on: [
    "Why this worked: RAG searched policy.pdf for 'refund policy damaged items', attached that exact rule to the prompt, and let the same AI write an accurate, verifiable answer.",
    "কেন এটি কাজ করেছে: RAG প্রথমে policy.pdf থেকে প্রাসঙ্গিক নিয়মটি খুঁজে বের করেছে, তারপর সেটি প্রশ্নের সাথে AI-কে দিয়েছে—ফলে একই AI সঠিক ও নির্ভরযোগ্য উত্তর দিতে পেরেছে।"
  ],

  // RAG learning resource
  rag_res_label: ["Learning Resource", "শেখার রিসোর্স"],
  rag_res_title: [
    "Video: RAG Explained For Beginners (KodeKloud)",
    "ভিডিও: RAG Explained For Beginners (KodeKloud)"
  ],
  rag_res_note: [
    "Covers Retrieval, Augmentation, and Generation with a practical document example.",
    "বাস্তব ডকুমেন্ট উদাহরণসহ Retrieval, Augmentation এবং Generation সহজভাবে ব্যাখ্যা করে।"
  ],

  // ---------- 2. Chunking ----------
  chunk_why: ["A whole book is too long to search or to give to the AI at once. Small pieces let us find exactly the useful part.", "পুরো বই একবারে খোঁজা বা AI-কে দেওয়া সম্ভব নয়। ছোট অংশ থাকলে ঠিক কাজের অংশটিই পাওয়া যায়।"],
  chunk_what: ["Chunking means cutting text into small pieces. Too small loses context, too big mixes topics. Overlap repeats a few words between neighbours so no sentence is cut in half.", "চাঙ্কিং মানে লেখাকে ছোট অংশে কাটা। বেশি ছোট হলে প্রসঙ্গ হারায়, বেশি বড় হলে বিষয় মিশে যায়। ওভারল্যাপ মানে পাশের অংশে কয়েকটি শব্দ পুনরাবৃত্তি, যাতে বাক্য মাঝখানে কেটে না যায়।"],
  chunk_try: ["Move both sliders and watch the text break into pieces.", "দুটি স্লাইডারই সরান এবং দেখুন লেখা কীভাবে অংশে ভাগ হয়।"],
  chunk_how: ["LangChain has ready-made splitters. You only choose chunk_size and chunk_overlap.", "LangChain-এ তৈরি স্প্লিটার আছে। আপনাকে শুধু chunk_size ও chunk_overlap ঠিক করতে হয়।"],
  chunk_tip: ["Start with 500 to 1000 characters and 10 to 20 percent overlap, then test with real questions.", "৫০০ থেকে ১০০০ অক্ষর এবং ১০ থেকে ২০ শতাংশ ওভারল্যাপ দিয়ে শুরু করুন, তারপর আসল প্রশ্ন দিয়ে পরীক্ষা করুন।"],
  chunk_sample: [
    "Our shop accepts returns within 7 days with a receipt. Delivery inside the city takes 3 to 5 days. You can pay by card or bKash. The office is open from 9am to 6pm, Saturday to Thursday. For damaged items, contact support within 48 hours.",
    "আমাদের দোকানে রসিদসহ ৭ দিনের মধ্যে পণ্য ফেরত নেওয়া হয়। শহরের ভেতরে ডেলিভারি হতে ৩ থেকে ৫ দিন লাগে। কার্ড বা বিকাশে পেমেন্ট করা যায়। অফিস শনিবার থেকে বৃহস্পতিবার সকাল ৯টা থেকে সন্ধ্যা ৬টা পর্যন্ত খোলা। ক্ষতিগ্রস্ত পণ্যের জন্য ৪৮ ঘণ্টার মধ্যে সাপোর্টে যোগাযোগ করুন।",
  ],
  chunk_label: ["Chunk size", "চাঙ্ক সাইজ"],
  chunk_ov_label: ["Overlap", "ওভারল্যাপ"],
  chunk_count: ["chunks", "টি অংশ"],
  chars: ["characters", "অক্ষর"],
  chunk_note: ["Underlined words are the overlap. They appear in two chunks so no sentence loses its context.", "দাগ দেওয়া শব্দগুলো ওভারল্যাপ। এগুলো দুই অংশেই আছে, তাই কোনো বাক্যের প্রসঙ্গ হারায় না।"],

// ---------- Chunking learning resource ----------
chunk_res_label: [
  "Learning Resource",
  "শেখার রিসোর্স"
],

chunk_res_title: [
  "LangChain Docs: Chunk documents for retrieval",
  "LangChain ডকুমেন্টেশন: Retrieval-এর জন্য ডকুমেন্ট Chunk করা"
],

chunk_res_note: [
  "Explore chunking strategies, chunk size and overlap, token-based splitting, and document metadata in the official LangChain guide.",
  "LangChain-এর অফিসিয়াল গাইডে chunking strategies, chunk size ও overlap, token-based splitting এবং document metadata সম্পর্কে জানুন।"
],

// ---------- 3. Tokens ----------

  token_why: [
    "The AI is a computer program. A computer cannot understand letters or words. It can only work with numbers.So your text must be changed into numbers before the AI can read it. That change has two parts: first cut the text into small pieces, then give each piece a number.This matters for RAG because the AI can only read a limited number of pieces at once, and you pay for every piece.",
    "AI একটি কম্পিউটার প্রোগ্রাম। কম্পিউটার অক্ষর বা শব্দ বুঝতে পারে না। সে শুধু সংখ্যা বোঝে।তাই AI পড়ার আগে আপনার লেখাকে সংখ্যায় বদলাতে হয়। এই বদলানোর দুটি অংশ: আগে লেখাকে ছোট ছোট টুকরোয় কাটা, তারপর প্রতিটি টুকরোকে একটি সংখ্যা দেওয়া।RAG-এর জন্য এটা গুরুত্বপূর্ণ, কারণ AI একসাথে সীমিত সংখ্যক টুকরোই পড়তে পারে, আর প্রতিটি টুকরোর জন্য খরচ হয়।",
  ],
  token_what: [
    "<b>Token</b> = one small piece of text. It can be a whole word, part of a word, a number, or a punctuation mark.<br><br><b>Tokenization</b> = the action of cutting text into tokens. (The token is the piece. Tokenization is the cutting.)<br><br><b>Token ID</b> = the number given to each token, like a roll number. The AI only sees these numbers.<br><br><b>Tokenizer</b> = the tool that does the cutting and numbering.<br><br><b>Example.</b> The sentence is: \"I love cats.\"<br>1. Tokenization cuts it: I | love | cats | . → 4 tokens<br>2. Each token gets an ID: 40 | 3021 | 9824 | 13 (example numbers)<br>3. The AI reads only: [40, 3021, 9824, 13]<br><br>Long or rare words are cut into more pieces. For example: \"unbelievable\" → un | believ | able.<br><br>Rule of thumb in English: 1 token ≈ 4 characters ≈ ¾ of a word. Bangla usually needs more tokens for the same meaning.",
    "<b>টোকেন</b> = লেখার একটি ছোট টুকরো। এটি হতে পারে পুরো শব্দ, শব্দের অংশ, সংখ্যা বা যতিচিহ্ন।<br><br><b>টোকেনাইজেশন</b> = লেখাকে টোকেনে কাটার কাজ। (টোকেন হলো টুকরো, আর টোকেনাইজেশন হলো কাটার প্রক্রিয়া।)<br><br><b>টোকেন ID</b> = প্রতিটি টোকেনকে দেওয়া সংখ্যা, অনেকটা রোল নম্বরের মতো। AI শুধু এই সংখ্যাগুলোই দেখে।<br><br><b>টোকেনাইজার</b> = যে টুল কাটা ও সংখ্যা দেওয়ার কাজ করে।<br><br><b>উদাহরণ।</b> বাক্যটি হলো: \"I love cats.\"<br>১. টোকেনাইজেশন কাটে: I | love | cats | . → ৪টি টোকেন<br>২. প্রতিটি টোকেন ID পায়: 40 | 3021 | 9824 | 13 (উদাহরণের সংখ্যা)<br>৩. AI শুধু এটুকুই পড়ে: [40, 3021, 9824, 13]<br><br>লম্বা বা বিরল শব্দ বেশি টুকরোয় কাটা হয়। যেমন: \"unbelievable\" → un | believ | able।<br><br>মোটামুটি হিসাব, ইংরেজিতে: ১ টোকেন ≈ ৪টি অক্ষর ≈ একটি শব্দের তিন-চতুর্থাংশ। একই অর্থের জন্য বাংলায় সাধারণত বেশি টোকেন লাগে।",
  ],
  token_try: ["Type your own text and watch it split into tokens.", "নিজের লেখা টাইপ করুন এবং দেখুন কীভাবে টোকেনে ভাগ হয়।"],
  token_how: ["You rarely tokenize by hand. But the tokenizer tells you the exact count, which helps you choose chunk sizes and estimate cost.", "টোকেনাইজ আপনি সাধারণত নিজে করেন না। তবে টোকেনাইজার সঠিক সংখ্যাটি বলে দেয়, যা চাঙ্ক সাইজ ঠিক করতে এবং খরচের আন্দাজ পেতে কাজে লাগে।"],
  token_tip: [
    "Common mistake: counting words instead of tokens. The context window (the maximum tokens per request) is shared by your question, the retrieved chunks and the answer. Leave room for all three.",
    "সাধারণ ভুল: টোকেনের বদলে শব্দ গোনা। কনটেক্সট উইন্ডো (প্রতি অনুরোধে সর্বোচ্চ টোকেন) আপনার প্রশ্ন, পাওয়া চাঙ্ক এবং উত্তর, তিনজনে ভাগ করে নেয়। তিনটির জন্যই জায়গা রাখুন।",
  ],
  token_label: ["Your text", "আপনার লেখা"],
  token_cnt: ["tokens", "টোকেন"],
  token_budget: ["Example budget: 40 tokens", "উদাহরণ বাজেট: ৪০ টোকেন"],
  token_note: ["Approximate. Real tokenizers split a little differently, but the idea is the same.", "আনুমানিক। আসল টোকেনাইজার একটু আলাদাভাবে ভাঙে, তবে ধারণা একই।"],


  // ---------- token & tokenization learning resource ----------
token_res_label: [
  "Learning Resource",
  "শেখার রিসোর্স"
],

  token_res_title: [
    "Guide: Tokens & Tokenization (Cohere Docs)",
    "গাইড: Tokens ও Tokenization (Cohere ডক্স)"
  ],
  token_res_note: [
    "Learn how text is broken into tokens, how token limits affect context windows, and how API pricing is calculated.",
    "টেক্সট কীভাবে ছোট টোকেনে ভাগ হয়, টোকেন সীমা কীভাবে কন্টেক্সট উইন্ডোকে প্রভাবিত করে এবং API খরচ কীভাবে হিসাব করা হয় তা জানুন।"
  ],

 // ---------- 4. Temperature ----------
  temp_why: [
    "When generating text, an AI assigns scores (logits) to possible next words and turns them into probabilities. If it only picks the #1 word, answers stay predictable—but in RAG, a slightly lower-ranked policy detail or phrasing might never get chosen, or a generic guess might win. If it picks randomly too often, factual answers can drift or invent details.",
    "টেক্সট তৈরি করার সময় AI সম্ভাব্য পরের শব্দগুলোর জন্য স্কোর (logits) নির্ধারণ করে এবং সেগুলোকে সম্ভাবনায় রূপ দেয়। সবসময় ১ নম্বর শব্দটি বাছলে উত্তর স্থির থাকে, কিন্তু RAG-এ কোনো গুরুত্বপূর্ণ পলিসির শব্দ বা উপযুক্ত প্রকাশ বাদ পড়তে পারে, কিংবা সাধারণ অনুমান সামনে চলে আসতে পারে। আবার খুব বেশি এলোমেলোভাবে বাছলে তথ্যনির্ভর উত্তর দিক হারাতে পারে বা বানানো তথ্য আসতে পারে।"
  ],
  temp_what: [
    "Temperature is a number (0 to 1 ) that scales those next-word probabilities before sampling. Low temperature (near 0) sharpens the distribution so the highest-probability words dominate. High temperature (closer to 1) flattens the probabilities, giving lower-ranked or more unusual words a real chance.",
    "টেম্পারেচার হলো একটি সংখ্যা (Cohere-এ ০ থেকে ১), যা শব্দ বাছার আগে সম্ভাবনার বণ্টনকে বদলে দেয়। কম টেম্পারেচার (০-এর কাছাকাছি) সম্ভাবনাকে তীক্ষ্ণ করে, ফলে সবচেয়ে সম্ভাব্য শব্দগুলো প্রাধান্য পায়। বেশি টেম্পারেচার (১-এর কাছাকাছি) সম্ভাবনাকে সমতল করে, তাই কম সম্ভাবনার বা ভিন্নধর্মী শব্দও সুযোগ পায়।"
  ],
temp_try: [
    "Drag the slider from 0.0 to 1.0 and watch how the probability of each next-word option shifts.",
    "স্লাইডারটি ০.০ থেকে ১.০ পর্যন্ত সরান এবং দেখুন প্রতিটি পরের শব্দের সম্ভাবনা কীভাবে বদলায়।"
  ],
  temp_how: [
    "In a chat or RAG API call, you pass `temperature` alongside your prompt and retrieved context. Keep it low (around 0.0–0.3) for factual Q&A so the model stays faithful to your chunks rather than improvising.",
    "চ্যাট বা RAG API কলে প্রম্পট ও রিট্রিভ করা কনটেক্সটের সাথে `temperature` প্যারামিটার পাঠানো হয়। তথ্যনির্ভর প্রশ্নোত্তরের জন্য এটি কম (প্রায় ০.০–০.৩) রাখুন, যাতে মডেল নিজের মতো বানিয়ে না লিখে ডকুমেন্টের তথ্যে অটল থাকে।"
  ],
  temp_tip: [
    "Use 0 to 0.3 for RAG, policy lookup, and extraction where accuracy matters most. Use 0.7 to 1.0 for creative writing, marketing angles, or brainstorming ideas.",
    "RAG, পলিসি খোঁজা বা তথ্য বের করার মতো কাজে যেখানে নির্ভুলতা জরুরি, সেখানে ০ থেকে ০.৩ ব্যবহার করুন। সৃজনশীল লেখা, মার্কেটিং আইডিয়া বা ব্রেইনস্টর্মিংয়ের জন্য ০.৭ থেকে ১.০ ব্যবহার করুন।"
  ],
  temp_label: ["Temperature", "টেম্পারেচার"],
  temp_next: [
    "Scenario: Policy says '7 days'. After “The refund window is …”, the model weighs these candidates:",
    "উদাহরণ: পলিসিতে '৭ দিন' লেখা আছে। “রিফান্ডের সময়সীমা হলো …” এরপর মডেল এই বিকল্পগুলো যাচাই করে:"
  ],
  w1: ["7 days (matches policy — accurate)", "৭ দিন (পলিসির সাথে মিলে — সঠিক)"],
  w2: ["one week (accurate phrasing, less exact)", "এক সপ্তাহ (সঠিক অর্থ, তবে হুবহু নয়)"],
  w3: ["14 days (conflicts with policy — wrong)", "১৪ দিন (পলিসির সাথে অমিল — ভুল)"],
  w4: ["a while (too vague for support)", "কিছু সময় (সাপোর্টের জন্য খুব অস্পষ্ট)"],
  temp_low: [
    "Low temperature (0.0–0.3) — Deterministic & grounded: Strongly favors '7 days' so customer support stays accurate and consistent.",
    "কম টেম্পারেচার (০.০–০.৩) — স্থির ও তথ্যনির্ভর: '৭ দিন'-কে সবচেয়ে বেশি প্রাধান্য দেয়, ফলে কাস্টমার সাপোর্টে সঠিক ও সামঞ্জস্যপূর্ণ উত্তর পাওয়া যায়।"
  ],
  temp_mid: [
    "Medium temperature (0.4–0.7) — Balanced: Keeps '7 days' ahead, while giving noticeable weight to alternatives like 'one week' or '14 days'.",
    "মাঝারি টেম্পারেচার (০.৪–০.৭) — ভারসাম্যপূর্ণ: '৭ দিন' এগিয়ে থাকলেও 'এক সপ্তাহ' বা '১৪ দিন'-এর মতো বিকল্পগুলোও ভালো সুযোগ পায়।"
  ],
  temp_high: [
    "High temperature (0.8–1.0) — Creative but risky: Flattens probabilities so '14 days' or 'a while' can be picked—useful for brainstorming, risky for factual RAG.",
    "বেশি টেম্পারেচার (০.৮–১.০) — সৃজনশীল কিন্তু ঝুঁকিপূর্ণ: সম্ভাবনার পার্থক্য কমিয়ে দেয়, ফলে '১৪ দিন' বা 'কিছু সময়' উঠে আসতে পারে—ব্রেইনস্টর্মিংয়ে ভালো, কিন্তু তথ্যনির্ভর RAG-এ ঝুঁকিপূর্ণ।"
  ],

  // Temperature learning resources
  temp_res_label: ["Learning Resources", "শেখার রিসোর্স"],

  temp_res1_title: [
    "Video: LLM Temperature Explained in 5 Minutes (KodeKloud)",
    "ভিডিও: LLM Temperature Explained in 5 Minutes (KodeKloud)"
  ],
  temp_res1_note: [
    "Explains randomness vs. creativity with practical task examples and why tuning matters.",
    "বাস্তব কাজের উদাহরণসহ randomness বনাম creativity এবং সঠিক temperature বাছার গুরুত্ব ব্যাখ্যা করে।"
  ],

  temp_res2_title: [
    "Guide: How to Get Predictable Outputs with Cohere Models",
    "গাইড: Cohere মডেল দিয়ে Predictable Output পাওয়ার উপায়"
  ],
  temp_res2_note: [
    "Covers tuning temperature (0–1, defaulting to 0.3) and using a seed parameter for more consistent results.",
    "০–১ রেঞ্জে temperature সেট করা (ডিফল্ট ০.৩) এবং তুলনামূলক স্থির ফলাফলের জন্য seed প্যারামিটার ব্যবহারের নিয়ম দেখায়।"
  ],
 // ---------- Embeddings & Semantic Search ----------
  embed_why: [
    "Keyword search only matches exact words—so a customer searching 'return my money' might miss a policy that says 'refund eligibility'. To find answers by meaning instead of exact words, text must be turned into numbers that capture meaning.",
    "কীওয়ার্ড সার্চ শুধু হুবহু শব্দ মেলায়—তাই কেউ 'return my money' খুঁজলে 'refund eligibility' লেখা পলিসি বাদ পড়তে পারে। হুবহু শব্দের বদলে অর্থ দিয়ে খুঁজতে হলে লেখাকে সংখ্যায় রূপ দিতে হয়, যা অর্থকে ধরে রাখে।"
  ],
  embed_what: [
    "An embedding is a list of numbers (a vector) that represents the meaning of text. Texts with similar meanings produce vectors close together in vector space—enabling semantic search (searching by meaning rather than exact keywords).",
    "এমবেডিং হলো সংখ্যার একটি তালিকা (ভেক্টর), যা লেখার অর্থ প্রকাশ করে। কাছাকাছি অর্থের লেখাগুলোর ভেক্টর কাছাকাছি থাকে—যার ফলে semantic search (হুবহু শব্দের বদলে অর্থের ভিত্তিতে খোঁজা) সম্ভব হয়।"
  ],
  embed_try: [
    "Semantic search example: click any sentence below to see its vector and compare how close the other sentences are in meaning.",
    "Semantic search উদাহরণ: নিচের যেকোনো বাক্যে ক্লিক করে এর ভেক্টর দেখুন এবং অন্য বাক্যগুলো অর্থে কতটা কাছে তা তুলনা করুন।"
  ],
  embed_how: [
    "In semantic search, you embed your document chunks once (e.g., with Cohere) and embed the user's query when they ask a question, then compare their vectors to find the closest meaning matches.",
    "Semantic search-এ প্রথমে ডকুমেন্টের অংশগুলো একবার এমবেড করা হয় (যেমন Cohere দিয়ে), প্রশ্ন এলে প্রশ্নটিকেও এমবেড করা হয়, এবং ভেক্টর তুলনা করে সবচেয়ে কাছের অর্থ খুঁজে নেওয়া হয়।"
  ],
  embed_tip: [
    "Always use the same embedding model for your documents and your questions, and set the right input type (document vs. query) when your model supports it. Mixing different models breaks meaning comparison.",
    "ডকুমেন্ট ও প্রশ্ন—দুটোর জন্যই একই এমবেডিং মডেল ব্যবহার করুন এবং মডেল সাপোর্ট করলে সঠিক input type (document বনাম query) দিন। আলাদা মডেল মেশালে অর্থের তুলনা ঠিকমতো হয় না।"
  ],
  e1: ["I love cats", "আমি বিড়াল ভালোবাসি"],
  e2: ["Kittens are adorable", "বিড়ালছানা খুব মিষ্টি"],
  e3: ["Dogs are loyal pets", "কুকুর বিশ্বস্ত পোষা প্রাণী"],
  e4: ["The stock market fell today", "আজ শেয়ারবাজার পড়ে গেছে"],

  // Embeddings learning resource
  embed_res_label: ["Learning Resource", "শেখার রিসোর্স"],
  embed_res_title: [
    "Guide: Embeddings Overview (Cohere Docs)",
    "গাইড: Embeddings ওভারভিউ (Cohere ডক্স)"
  ],
  embed_res_note: [
    "Explains how text embeddings represent meaning and power semantic search and retrieval.",
    "টেক্সট এমবেডিং কীভাবে অর্থ প্রকাশ করে এবং semantic search ও retrieval-এ কাজ করে তা ব্যাখ্যা করে।"
  ],

 // ---------- 5. Qdrant ----------

qdrant_why: [
  "When you convert documents into embedding vectors, you may have thousands or millions of vectors. Searching through every vector one by one can become slow. Qdrant helps you find similar vectors quickly using Vector Search. For example, it can understand that 'return a product' and 'refunds accepted' are related in meaning, even though the words are different.",

  "ডকুমেন্টকে Embedding Vector-এ রূপান্তর করলে হাজার বা লাখ লাখ Vector তৈরি হতে পারে। প্রতিটি প্রশ্নের জন্য সব Vector একে একে Search করলে অনেক সময় লাগতে পারে। Qdrant দ্রুত Similar Vector খুঁজে পেতে সাহায্য করে। যেমন, 'return a product' এবং 'refunds accepted'—শব্দ আলাদা হলেও এদের অর্থের মধ্যে সম্পর্ক রয়েছে।"
],

qdrant_what: [
  "Qdrant is a Vector Database that stores embedding vectors and helps find similar information. When a user asks a question, the application converts it into a vector. Qdrant compares that vector with the stored vectors and returns the most relevant matches.",

  "Qdrant হলো একটি Vector Database, যা Embedding Vector সংরক্ষণ করে এবং Similar Information খুঁজে পেতে সাহায্য করে। User কোনো প্রশ্ন করলে Application সেটিকে একটি Vector-এ রূপান্তর করে। এরপর Qdrant সেটিকে সংরক্ষিত Vector-গুলোর সঙ্গে Compare করে সবচেয়ে Relevant Result খুঁজে দেয়।"
],

qdrant_try: [
    "Try this example: A customer asks, 'Can I return a product?' Qdrant searches the stored document chunks and should find 'Returns are accepted within 7 days' as a relevant result. Now change the result limit from 1 to 4. You will see up to 4 matching results. The limit controls how many results Qdrant returns. Your application decides which returned text to send to the LLM as context.",

    "এই উদাহরণটি চেষ্টা করুন: একজন Customer প্রশ্ন করলেন, 'আমি কি পণ্য ফেরত দিতে পারি?' Qdrant সংরক্ষিত Document Chunk-গুলোর মধ্যে Search করে '৭ দিনের মধ্যে পণ্য ফেরত নেওয়া হয়' এমন একটি Relevant Result খুঁজে পেতে পারে। এবার Result Limit ১ থেকে ৪ করুন। সর্বোচ্চ ৪টি Matching Result দেখতে পাবেন। Limit নির্ধারণ করে Qdrant কতগুলো Result ফেরত দেবে। এরপর Application ঠিক করবে কোন Text LLM-এর Prompt-এ Context হিসেবে পাঠানো হবে।"
  ],

  qdrant_how: [
    "First, create a collection in Qdrant. Set its vector size to match the output dimension of your embedding model, and choose a suitable distance metric. Next, upsert your document chunks with their embedding vectors and payloads (original text and metadata). When a user asks a question, convert that question into an embedding using a compatible model. Then, query Qdrant using that vector and set a limit to retrieve the top matching chunks for your application or LLM.",

    "প্রথমে Qdrant-এ একটি Collection তৈরি করুন। Collection-এর Vector Size আপনার Embedding Model-এর Output Dimension-এর সঙ্গে মিলিয়ে সেট করুন এবং উপযুক্ত Distance Metric নির্বাচন করুন। এরপর প্রতিটি Document Chunk-এর Embedding Vector ও Payload (মূল Text এবং Metadata) Upsert করুন। User প্রশ্ন করলে একটি Compatible Embedding Model দিয়ে সেই প্রশ্নের Embedding তৈরি করুন। তারপর সেই Vector দিয়ে Qdrant-এ Query করুন এবং Limit সেট করে সবচেয়ে Relevant Chunk-গুলো Retrieve করুন।"
  ],

  qdrant_k: [
    "Number of results to retrieve (limit)",
    "কতগুলো Result পাওয়া যাবে (limit)"
  ],

  d1: [
    "Returns are accepted within 7 days with a receipt.",
    "রসিদসহ ৭ দিনের মধ্যে পণ্য ফেরত নেওয়া হয়।"
  ],

  d2: [
    "Delivery takes 3 to 5 days.",
    "ডেলিভারিতে ৩ থেকে ৫ দিন সময় লাগে।"
  ],

  d3: [
    "We accept payments by card or bKash.",
    "আমরা Card অথবা bKash-এর মাধ্যমে Payment গ্রহণ করি।"
  ],

  d4: [
    "Office hours are 9 AM to 6 PM.",
    "অফিস সকাল ৯টা থেকে সন্ধ্যা ৬টা পর্যন্ত খোলা থাকে।"
  ],

  q1: [
    "Can I return a product?",
    "আমি কি পণ্য ফেরত দিতে পারি?"
  ],

  q2: [
    "How long does delivery take?",
    "ডেলিভারি করতে কতদিন সময় লাগে?"
  ],

  q3: [
    "How can I pay?",
    "আমি কীভাবে Payment করতে পারি?"
  ],

  a1: [
    "Yes. You can return a product within 7 days if you have the receipt.",
    "হ্যাঁ। রসিদ থাকলে ৭ দিনের মধ্যে পণ্য ফেরত দিতে পারবেন।"
  ],

  a2: [
    "Delivery takes 3 to 5 days.",
    "ডেলিভারিতে ৩ থেকে ৫ দিন সময় লাগে।"
  ],

  a3: [
    "You can pay by card or bKash.",
    "আপনি Card অথবা bKash দিয়ে Payment করতে পারবেন।"
  ],

  s1: [
    "policy.pdf · page 2",
    "policy.pdf · পৃষ্ঠা ২"
  ],

  s2: [
    "shipping.pdf · page 1",
    "shipping.pdf · পৃষ্ঠা ১"
  ],

  s3: [
    "payment.pdf · page 1",
    "payment.pdf · পৃষ্ঠা ১"
  ],

// qdrant learning resource
  qdrant_res_label: ["Learning Resources", "শেখার রিসোর্স"],

  qdrant_res1_title: [
    "Video: What is a Vector Database? Powering Semantic Search & AI Applications",
    "ভিডিও: What is a Vector Database? Powering Semantic Search & AI Applications"
  ],
  qdrant_res1_note: [
    "Explains how vector embeddings bridge the semantic gap and how vector databases use indexing for fast similarity search and RAG.",
    "ভেক্টর এমবেডিং কীভাবে অর্থের ফারাক দূর করে এবং ভেক্টর ডেটাবেস কীভাবে ইনডেক্সিং দিয়ে দ্রুত সিমিলারিটি সার্চ ও RAG চালায় তা ব্যাখ্যা করে।"
  ],

  qdrant_res2_title: [
    "Guide: Qdrant and Cohere Integration Guide",
    "গাইড: Qdrant এবং Cohere ইন্টিগ্রেশন গাইড"
  ],
  qdrant_res2_note: [
    "Shows how to connect Cohere embeddings with Qdrant's vector database for semantic search and retrieval workflows.",
    "Semantic search এবং retrieval ওয়ার্কফ্লোতে Cohere এমবেডিংয়ের সাথে Qdrant ভেক্টর ডেটাবেস যুক্ত করার নিয়ম দেখায়।"
  ],

  // ---------- 6. Cohere ----------

  cohere_why: [
    "Building a RAG pipeline often means stitching together separate tools for embeddings, relevance scoring, and response generation—which adds complexity, extra APIs to manage, and inconsistent behavior. Using one unified platform lets you handle meaning, ranking, and answer writing together cleanly.",
    "একটি RAG পাইপলাইন বানাতে প্রায়ই এমবেডিং, প্রাসঙ্গিকতা যাচাই এবং উত্তর লেখার জন্য আলাদা আলাদা টুল জোড়া দিতে হয়—যাতে জটিলতা, একাধিক API সামলানো এবং অসামঞ্জস্য তৈরি হয়। একটি সমন্বিত প্ল্যাটফর্ম ব্যবহার করলে অর্থ বোঝা, র‍্যাঙ্কিং এবং উত্তর লেখার কাজগুলো পরিচ্ছন্নভাবে একসাথে করা যায়।"
  ],
  cohere_what: [
    "Cohere is an AI platform built for enterprise search and RAG workflows. In our pipeline, it provides Embed models (turning text into vectors for meaning), Rerank models (re-ordering retrieved chunks by true relevance to the question), and Command models (generating grounded answers from your context).",
    "Cohere হলো একটি AI প্ল্যাটফর্ম, যা এন্টারপ্রাইজ সার্চ ও RAG ওয়ার্কফ্লোর জন্য তৈরি। আমাদের পাইপলাইনে এটি দেয় Embed মডেল (লেখাকে ভেক্টরে রূপ দিতে), Rerank মডেল (প্রশ্নের প্রকৃত প্রাসঙ্গিকতা অনুযায়ী চাঙ্কগুলো পুনরায় সাজাতে) এবং Command মডেল (প্রাপ্ত তথ্যের ভিত্তিতে নির্ভরযোগ্য উত্তর লিখতে)।"
  ],


  // cohere resources
  cohere_res_label: ["Learning Resource", "শেখার রিসোর্স"],
  cohere_res_title: [
    "Website: Cohere Official Platform & Documentation",
    "ওয়েবসাইট: Cohere অফিসিয়াল প্ল্যাটফর্ম ও ডকুমেন্টেশন"
  ],
  cohere_res_note: [
    "Explore Cohere's Embed, Rerank, and Command models along with API guides.",
    "API গাইডসহ Cohere-এর Embed, Rerank এবং Command মডেলগুলো ঘুরে দেখুন।"
  ],

// ---------- 7. Reranking ----------
 
rerank_why: [
  "Vector Search quickly finds documents that are semantically similar to the user's question. However, similar meaning does not always mean the document contains the exact answer. For example, if a user asks 'Can I return a product?', vector search might find documents about return policies, refunds, and delivery. Some may be related but not directly answer the question. Reranking helps identify which results are most relevant.",

  "Vector Search দ্রুত User-এর প্রশ্নের অর্থের সঙ্গে সম্পর্কিত Document খুঁজে বের করে। কিন্তু অর্থের মিল থাকলেই যে Document-টি প্রশ্নের সঠিক উত্তর দেবে, এমন নয়। যেমন, User যদি প্রশ্ন করে 'Can I return a product?', তাহলে Search-এ Return Policy, Refund এবং Delivery সম্পর্কিত Document আসতে পারে। এগুলো একই বিষয়ের হলেও সবগুলো সরাসরি প্রশ্নের উত্তর দেয় না। Reranking সবচেয়ে Relevant Result বেছে নিতে সাহায্য করে।"
],

rerank_what: [
  "Reranking is a second step that improves search results. First, vector search retrieves a group of possible matches. Then, a Reranker Model compares the user's question with each retrieved result and gives it a relevance score. Finally, it sorts the results from most relevant to least relevant. This helps the AI receive better information before generating an answer.",

  "Reranking হলো Search Result আরও ভালোভাবে সাজানোর একটি দ্বিতীয় ধাপ। প্রথমে Vector Search সম্ভাব্য কিছু Relevant Result খুঁজে বের করে। এরপর Reranker Model User-এর প্রশ্নের সঙ্গে প্রতিটি Result Compare করে একটি Relevance Score দেয়। তারপর সবচেয়ে Relevant Result থেকে কম Relevant Result অনুযায়ী সাজানো হয়। ফলে AI উত্তর তৈরি করার আগে আরও ভালো তথ্য পেতে পারে।"
],

rerank_try: [
  "Try the same store policy question in two modes: Search Only and Search + Rerank. In Search Only, results are shown in the order returned by vector search. In Search + Rerank, a Reranker Model checks those results again and reorders them based on relevance. Compare both lists to see how reranking can move the best answer closer to the top.",

  "একই Store Policy Question দুটি Mode-এ পরীক্ষা করুন: Search Only এবং Search + Rerank। Search Only Mode-এ Vector Search যে ক্রমে Result দেয়, সেই ক্রমেই দেখানো হয়। Search + Rerank Mode-এ Reranker Model Result-গুলো আবার যাচাই করে Relevance অনুযায়ী নতুন করে সাজায়। দুটি Result List তুলনা করুন এবং দেখুন কীভাবে Reranking সবচেয়ে ভালো উত্তরটিকে উপরে নিয়ে আসতে পারে।"
],

rerank_how: [
  "Reranking usually works in two stages. First, vector search retrieves a larger set of candidate results, such as the top 10 or 20 chunks. Second, a Reranker Model evaluates each candidate together with the user's question and assigns a relevance score. The results are then reordered, and only the top few chunks, such as 3, are passed to the LLM. Vector search handles fast retrieval, while reranking improves the relevance of the selected results.",

  "Reranking সাধারণত দুটি ধাপে কাজ করে। প্রথমে Vector Search অনেকগুলো সম্ভাব্য Result খুঁজে বের করে, যেমন সেরা ১০ বা ২০টি Chunk। দ্বিতীয় ধাপে Reranker Model User-এর প্রশ্ন এবং প্রতিটি Chunk একসঙ্গে বিশ্লেষণ করে Relevance Score দেয়। এরপর Result-গুলো নতুন করে সাজানো হয় এবং সেরা কয়েকটি Chunk, যেমন ৩টি, LLM-এর কাছে পাঠানো হয়। Vector Search দ্রুত তথ্য খুঁজে দেয়, আর Reranking সবচেয়ে Relevant তথ্য বেছে নিতে সাহায্য করে।"
],

  rerank_tip: [
    "Reranking costs one extra API call but often gives the biggest quality jump for the least effort.",
    "রি-র‍্যাংকিংয়ে একটি বাড়তি API কল লাগে, কিন্তু কম পরিশ্রমে প্রায়ই সবচেয়ে বড় মান-উন্নতি দেয়।"
  ],
  rr_q: ["How do I return an item?", "আমি কীভাবে পণ্য ফেরত দেব?"],
  rr_off: ["Search only", "শুধু সার্চ"],
  rr_on: ["Search + Rerank", "সার্চ + রি-র‍্যাংক"],
  rr_d1: [
    "Return shipping labels are printed at the courier office",
    "রিটার্ন শিপিং লেবেল কুরিয়ার অফিসে প্রিন্ট হয়"
  ],
  rr_d2: [
    "Returns are accepted within 7 days with a receipt",
    "রসিদসহ ৭ দিনের মধ্যে পণ্য ফেরত নেওয়া হয়"
  ],
  rr_d3: [
    "Delivery takes 3 to 5 days",
    "ডেলিভারিতে ৩ থেকে ৫ দিন লাগে"
  ],
  rr_note_off: [
    "Search found related topics, but the best answer is only #2.",
    "সার্চ সম্পর্কিত বিষয় পেয়েছে, কিন্তু সেরা উত্তরটি মাত্র দুই নম্বরে।"
  ],
  rr_note_on: [
    "Rerank read each text with the question and moved the real answer to #1.",
    "রি-র‍্যাংক প্রশ্নের সাথে প্রতিটি লেখা পড়ে আসল উত্তরটিকে এক নম্বরে এনেছে।"
  ],

  // rerank learning resources
  rerank_res_label: ["Learning Resources", "শেখার রিসোর্স"],

  rerank_res2_title: [
    "Guide: Cohere Rerank Documentation",
    "গাইড: Cohere Rerank ডকুমেন্টেশন"
  ],
  rerank_res2_note: [
    "Covers Cohere Rerank models, relevance scoring, and how to reorder search candidates for RAG.",
    "RAG-এর জন্য Cohere Rerank মডেল, প্রাসঙ্গিকতার স্কোর এবং সার্চ ফলাফল সাজানোর নিয়ম ব্যাখ্যা করে।"
  ],

// ---------- 9. Citations ----------

cite_why: [
  "An AI can sometimes give incorrect information or generate answers that are not supported by the documents. Citations help users verify where the information came from. They make AI answers more transparent, trustworthy, and easier to check.",

  "AI কখনো ভুল তথ্য দিতে পারে অথবা Document-এ নেই এমন তথ্যও উত্তর হিসেবে দিতে পারে। Citation ব্যবহার করলে User সহজেই যাচাই করতে পারে তথ্যটি কোথা থেকে এসেছে। এটি AI-এর উত্তরকে আরও স্বচ্ছ, বিশ্বাসযোগ্য এবং যাচাইযোগ্য করে।"
],

cite_what: [
  "A citation is a reference that connects an answer to the exact document or text chunk used to generate it. For example, [1] may point to policy.pdf, page 2. Users can click the citation to check the original information. In RAG, we can do this because we already know which document chunks were retrieved and sent to the LLM.",

  "Citation হলো এমন একটি Reference, যা AI-এর উত্তরের সঙ্গে সেই নির্দিষ্ট Document বা Text Chunk-এর সংযোগ তৈরি করে, যেখান থেকে তথ্যটি নেওয়া হয়েছে। যেমন, [1] দিয়ে policy.pdf-এর ২ নম্বর পৃষ্ঠা বোঝানো হতে পারে। User Citation-এ ক্লিক করে মূল তথ্য যাচাই করতে পারে। RAG-এ এটি করা সম্ভব, কারণ আমরা জানি কোন Document Chunk Retrieve করে LLM-কে দেওয়া হয়েছে।"
],

cite_try: [
  "Read the AI answer and look for citation numbers such as [1] or [2]. Click a citation to view its original source, including the file name, page number, and relevant text. Compare the source with the answer to see whether the information is supported by the document.",

  "AI-এর উত্তরটি পড়ুন এবং [1] বা [2]-এর মতো Citation Number খুঁজুন। কোনো Citation-এ ক্লিক করলে মূল Source, File Name, Page Number এবং সংশ্লিষ্ট Text দেখতে পাবেন। এরপর Document-এর তথ্যের সঙ্গে AI-এর উত্তর মিলিয়ে যাচাই করুন উত্তরটি সঠিকভাবে দেওয়া হয়েছে কি না।"
],

cite_how: [
  "First, store the source information (file name, page number, and original text) with every document chunk. During retrieval, keep the source information linked to each retrieved chunk. Send the chunks and their reference IDs to the LLM and instruct it to use citations in its answer. Finally, match each citation number with its original source so users can open and verify it.",

  "প্রথমে প্রতিটি Document Chunk-এর সঙ্গে Source Information, যেমন File Name, Page Number এবং Original Text সংরক্ষণ করুন। Search করার সময় প্রতিটি Retrieved Chunk-এর Source Information-ও সঙ্গে রাখুন। এরপর Chunk-গুলো এবং তাদের Reference ID LLM-কে দিন এবং উত্তরে Citation ব্যবহার করতে বলুন। সবশেষে প্রতিটি Citation Number-এর সঙ্গে তার Original Source যুক্ত করুন, যাতে User ক্লিক করে তথ্য যাচাই করতে পারে।"
],

cite_tip: [
  "Always keep the original file name, page number, and source reference with each document chunk. This makes it easier to create accurate citations later. Remember, citations do not automatically guarantee that an answer is correct, so always check whether the cited source actually supports the statement.",

  "প্রতিটি Document Chunk-এর সঙ্গে Original File Name, Page Number এবং Source Reference সংরক্ষণ করুন। এতে পরবর্তীতে সঠিক Citation তৈরি করা সহজ হয়। মনে রাখবেন, Citation থাকলেই উত্তর সঠিক হবে এমন নয়। Citation-এর Source সত্যিই উত্তরের তথ্য সমর্থন করছে কি না, তা যাচাই করতে হবে।"
],

cite_hint: [
  "Click [1] or [2] to see the original document and check where the answer came from.",

  "[১] অথবা [২]-এ ক্লিক করে Original Document দেখুন এবং AI-এর উত্তর কোন তথ্যের ভিত্তিতে তৈরি হয়েছে তা যাচাই করুন।"
],

cite_a1: [
  "Returns are accepted within 7 days with a receipt. [1]",

  "রসিদসহ ৭ দিনের মধ্যে পণ্য ফেরত নেওয়া হয়। [১]"
],

cite_a2: [
  "Delivery inside the city takes 3 to 5 days. [2]",

  "শহরের ভেতরে ডেলিভারিতে ৩ থেকে ৫ দিন লাগে। [২]"
],

src1_name: [
  "policy.pdf · page 2",

  "policy.pdf · পৃষ্ঠা ২"
],

src1_text: [
  "…returns are accepted within 7 days of purchase when accompanied by a receipt…",

  "…ক্রয়ের ৭ দিনের মধ্যে রসিদসহ পণ্য ফেরত গ্রহণ করা হয়…"
],

src2_name: [
  "shipping.pdf · page 1",

  "shipping.pdf · পৃষ্ঠা ১"
],

src2_text: [
  "…delivery inside the city usually takes between 3 and 5 working days…",

  "…শহরের ভেতরে ডেলিভারিতে সাধারণত ৩ থেকে ৫ কার্যদিবস লাগে…"
  ],

  // cite learning resource
  cite_res_label: ["Learning Resource", "শেখার রিসোর্স"],
  cite_res_title: [
    "Guide: RAG Citations in Cohere Docs",
    "গাইড: Cohere ডক্সে RAG Citations"
  ],
  cite_res_note: [
    "Shows how to pass documents to Cohere's Chat API and map generated citations back to source chunks.",
    "Cohere-এর Chat API-তে ডকুমেন্ট পাঠিয়ে তৈরি হওয়া citation কীভাবে মূল সোর্স চাঙ্কের সাথে মেলাতে হয় তা দেখায়।"
  ],

// ---------- 10. LangChain ----------
  langchain_why: [
    "Wiring loaders, splitters, embeddings, vector stores, and LLMs together by hand gets messy and repetitive as a RAG app grows. A framework gives you consistent building blocks and cleaner orchestration.",
    "RAG অ্যাপ বড় হলে loader, splitter, embedding, vector store এবং LLM হাতে হাতে জোড়া দেওয়া জটিল ও পুনরাবৃত্তিমূলক হয়ে ওঠে। একটি ফ্রেমওয়ার্ক দিলে গোছানো বিল্ডিং ব্লক ও পরিচ্ছন্ন সংযোগ পাওয়া যায়।"
  ],
  langchain_what: [
    "LangChain is an open-source framework for building LLM and RAG applications. It provides standard interfaces and integrations to load documents, split chunks, connect embeddings and vector stores like Qdrant, and run chains or prompts.",
    "LangChain হলো LLM এবং RAG অ্যাপ্লিকেশন বানানোর একটি ওপেন-সোর্স ফ্রেমওয়ার্ক। এটি ডকুমেন্ট লোড করা, চাঙ্ক ভাগ করা, Qdrant-এর মতো ভেক্টর স্টোর ও এমবেডিং যুক্ত করা এবং প্রম্পট বা চেইন চালানোর জন্য আদর্শ ইন্টারফেস দেয়।"
  ],
  langchain_res_label: ["Learning Resource", "শেখার রিসোর্স"],
  langchain_res_title: [
    "Docs: LangChain Overview",
    "ডক্স: LangChain ওভারভিউ"
  ],
  langchain_res_note: [
    "Covers core LangChain concepts, components, and how applications are structured.",
    "LangChain-এর মূল ধারণা, কম্পোনেন্ট এবং অ্যাপ্লিকেশন সাজানোর নিয়ম তুলে ধরে।"
  ],


// ---------- 11. Full RAG Pipeline ----------

pipeline_why: [
  "We have learned each part of RAG separately. Now, let's see how everything works together. A complete RAG application prepares documents first and then uses them to answer user questions.",

  "আমরা RAG-এর প্রতিটি বিষয় আলাদাভাবে শিখেছি। এবার দেখব সবগুলো কীভাবে একসঙ্গে কাজ করে। একটি সম্পূর্ণ RAG Application প্রথমে Document প্রস্তুত করে এবং পরে সেই তথ্য ব্যবহার করে User-এর প্রশ্নের উত্তর দেয়।"
],

pipeline_what: [
  "The RAG pipeline has two main stages. First, documents are loaded, split into chunks, converted into embeddings, and stored in Qdrant. When a user asks a question, the application creates a query embedding, searches Qdrant, reranks the results, and sends the best chunks to Cohere. Finally, Cohere generates an answer with citations.",

  "RAG Pipeline-এর দুটি প্রধান Stage রয়েছে। প্রথমে Document Load করা হয়, ছোট Chunk-এ ভাগ করা হয়, Embedding তৈরি করে Qdrant-এ Store করা হয়। User প্রশ্ন করলে Application Query Embedding তৈরি করে, Qdrant-এ Search করে এবং Result-গুলো Rerank করে। এরপর সেরা Chunk-গুলো Cohere-তে পাঠানো হয়। সবশেষে Cohere Citation-সহ Final Answer তৈরি করে।"
],

pipeline_try: [
  "Choose a sample customer question and press Run. Follow each step to see how the question moves through the RAG pipeline and becomes an answer with its source.",

  "একটি Sample Customer Question বেছে নিয়ে Run চাপুন। প্রতিটি Step অনুসরণ করুন এবং দেখুন কীভাবে একটি প্রশ্ন RAG Pipeline-এর মধ্য দিয়ে Citation-সহ Final Answer-এ পরিণত হয়।"
],

pipeline_how: [
  "First, prepare your documents and store their embeddings in Qdrant. Then, whenever a user clicks Ask, your application embeds the question, retrieves relevant chunks from Qdrant, and reranks them. The best results are passed to Cohere's Chat API, which generates the final answer with citations.",

  "প্রথমে Document প্রস্তুত করে সেগুলোর Embedding Qdrant-এ Store করুন। এরপর User প্রতিবার Ask Button চাপলে Application প্রশ্নটির Embedding তৈরি করে, Qdrant থেকে Relevant Chunk Retrieve করে এবং সেগুলো Rerank করে। সবচেয়ে Relevant Result-গুলো Cohere Chat API-তে পাঠানো হয়, যা সবশেষে Citation-সহ Final Answer তৈরি করে।"
],

pipeline_tip: [
  "Document preparation usually happens once when documents are added or updated. You do not need to create all document embeddings again for every question. Only the retrieval and answer generation steps run for each new user question.",

  "Document Preparation সাধারণত নতুন Document যোগ বা Update করার সময় করা হয়। প্রতিটি প্রশ্নের জন্য আবার সব Document-এর Embedding তৈরি করার প্রয়োজন নেই। User-এর প্রতিটি নতুন প্রশ্নের সময় মূলত Retrieval এবং Answer Generation-এর Step-গুলো চলে।"
],


// ---------- Interactive Pipeline Labels ----------

run: ["Run Pipeline", "Pipeline চালান"],

ps1: ["User Question", "User-এর প্রশ্ন"],
ps2: ["Query Embedding", "Query Embedding"],
ps3: ["Qdrant Search", "Qdrant Search"],
ps4: ["Reranking", "Reranking"],
ps5: ["Answer + Citations", "উত্তর + Citation"],


// ---------- 11. Full RAG Pipeline ----------

pipeline_why_title: [
  "Why does the complete RAG workflow matter?",
  "সম্পূর্ণ RAG Workflow বোঝা কেন গুরুত্বপূর্ণ?"
],

pipeline_what_title: [
  "How does a RAG application work from start to finish?",
  "একটি RAG Application শুরু থেকে শেষ পর্যন্ত কীভাবে কাজ করে?"
],

pipeline_why: [
  "We have learned about RAG, Chunking, Embeddings, Qdrant, Reranking, and Citations separately. But in a real AI application, all these components work together. Understanding the complete workflow helps us see how raw documents become useful information and how a user's question turns into an answer supported by sources.",

  "আমরা RAG, Chunking, Embedding, Qdrant, Reranking এবং Citation আলাদাভাবে শিখেছি। কিন্তু বাস্তবে একটি AI Application-এ সবগুলো Component একসঙ্গে কাজ করে। সম্পূর্ণ Workflow বুঝলে আমরা জানতে পারি কীভাবে সাধারণ Document থেকে প্রয়োজনীয় তথ্য তৈরি হয় এবং User-এর প্রশ্নের উত্তর Source-সহ দেওয়া হয়।"
],

pipeline_what: [
  "A RAG application works in two main stages. First, documents are loaded, divided into smaller chunks, converted into embeddings, and stored in Qdrant. This prepares the knowledge base. Next, when a user asks a question, the application creates a query embedding, searches Qdrant, and optionally reranks the results. The relevant chunks are then sent to Cohere's Chat API to generate an answer with citations.",

  "একটি RAG Application মূলত দুটি Stage-এ কাজ করে। প্রথমে Document Load করে ছোট ছোট Chunk-এ ভাগ করা হয়, Embedding তৈরি করে Qdrant-এ Store করা হয়। এভাবে Knowledge Base প্রস্তুত হয়। এরপর User প্রশ্ন করলে Application Query Embedding তৈরি করে Qdrant-এ Search করে এবং প্রয়োজন অনুযায়ী Result Rerank করে। সবশেষে Relevant Chunk-গুলো Cohere Chat API-তে পাঠানো হয়, যা Citation-সহ উত্তর তৈরি করে।"
],

pipeline_try: [
  "Choose a sample customer question and press Run Pipeline. Follow each step to see how the question is processed, how relevant information is retrieved, and how the final answer is generated with its source.",

  "একটি Sample Customer Question নির্বাচন করে Run Pipeline চাপুন। প্রতিটি Step অনুসরণ করুন এবং দেখুন কীভাবে প্রশ্নটি Process হয়, Relevant Information Retrieve করা হয় এবং Source-সহ Final Answer তৈরি হয়।"
],

pipeline_how: [
  "In a real project, you can build the application using Python. First, prepare your documents and store their embeddings in Qdrant. Then, your application processes each new question, retrieves relevant chunks, and reranks them. Finally, Cohere's Chat API uses the retrieved information to generate an answer with citations. Streamlit can provide the user interface for this workflow.",

  "বাস্তব Project-এ আপনি Python ব্যবহার করে Application তৈরি করতে পারেন। প্রথমে Document প্রস্তুত করে সেগুলোর Embedding Qdrant-এ Store করুন। এরপর প্রতিটি নতুন প্রশ্ন Process করে Relevant Chunk Retrieve এবং Rerank করুন। সবশেষে Cohere Chat API Retrieved Information ব্যবহার করে Citation-সহ Answer তৈরি করবে। এই সম্পূর্ণ Workflow-এর User Interface তৈরিতে Streamlit ব্যবহার করতে পারেন।"
],

pipeline_tip: [
  "You can use Streamlit to build an interactive RAG web application, or Google Colab to experiment with and test your Python code step by step. These tools serve different purposes. Also, document embeddings usually need to be generated again only when your documents are added or updated.",

  "Interactive RAG Web Application তৈরির জন্য Streamlit ব্যবহার করতে পারেন। অন্যদিকে, Python Code ধাপে ধাপে পরীক্ষা ও Experiment করার জন্য Google Colab ব্যবহার করতে পারেন। দুটি Platform-এর কাজ আলাদা। এছাড়া নতুন Document যোগ বা Update না হলে সাধারণত সব Document-এর Embedding আবার তৈরি করার প্রয়োজন হয় না।"
],


// ---------- Interactive Pipeline ----------

run: ["Run Pipeline", "Pipeline চালান"],

ps1: ["User Question", "User-এর প্রশ্ন"],
ps2: ["Query Embedding", "Query Embedding"],
ps3: ["Qdrant Search", "Qdrant Search"],
ps4: ["Reranking", "Reranking"],
ps5: ["Answer + Citations", "উত্তর + Citation"],


// ---------- Development Resources ----------

pipeline_res_label: [
  "Where can you build and test your project?",
  "কোথায় Project তৈরি ও পরীক্ষা করবেন?"
],

pipeline_streamlit_title: [
  "Streamlit – Build Your RAG Application",
  "Streamlit – RAG Application তৈরি করুন"
],

pipeline_streamlit_note: [
  "Build an interactive Python web application with a chat interface, file upload, and other useful features.",
  "Chat Interface, File Upload এবং অন্যান্য Feature-সহ একটি Interactive Python Web Application তৈরি করুন।"
],

pipeline_colab_title: [
  "Google Colab – Experiment with Python",
  "Google Colab – Python নিয়ে Experiment করুন"
],

pipeline_colab_note: [
  "Write and run Python code in your browser. Useful for testing embeddings, Qdrant search, Cohere, and individual RAG steps.",
  "Browser-এ Python Code লিখুন ও Run করুন। Embedding, Qdrant Search, Cohere এবং RAG-এর প্রতিটি Step পরীক্ষা করার জন্য এটি উপযোগী।"
],


};

let lang = localStorage.getItem("lang") || "en";

export const t = (key) => (D[key] ? D[key][lang === "en" ? 0 : 1] : key);

export function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById("lang-btn").textContent = t("btn");
  document.dispatchEvent(new Event("langchange"));
}

export function toggleLang() {
  lang = lang === "en" ? "bn" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
}