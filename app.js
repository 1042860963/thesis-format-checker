const COMMENT_RULES = {
  task: [
    "封面固定内容：南华大学为隶书初号，任务书标题为宋体二号，模板固定内容不要改动。",
    "题目、学院、姓名、专业班级、教师等填写区域使用宋体小二；模板没有横线的位置需要补横线。",
    "班级格式重点检查，建议为“本21汉语言02班”这类结构。",
    "正文内容为宋体小四、不加粗、首行缩进 2 字符、1.5 倍行距。",
    "参考文献建议专著 1-2 本，其他文献 4-8 篇，尽量使用近 5 年文献。",
    "指导老师签名应为手写或电子签名，不可直接打字；日期需统一并按年级调整年份。"
  ],
  proposal: [
    "开题报告标题：宋体四号、加粗、居中。",
    "表头信息为宋体五号；班级格式为“本年级专业01班”。",
    "题目来源和题目类型需与毕业设计管理系统一致，并从模板给出的选项中选择。",
    "表内标题保持加粗，不改动原始表格标题。",
    "正文内容为宋体小四、不加粗、首行缩进 2 字符、1.5 倍行距，表格每页到底。",
    "指导教师意见应填写评价性文字；签名不可打字；日期按年级统一调整。"
  ],
  thesis: [
    "封面题目：仿宋小二、居中，题目长短可增删行但需保留横线；注意班级和日期。",
    "原创性声明、版权授权书签名必须手写或电子签名，不可打字。",
    "中文摘要标题为黑体三号居中；“摘要”“关键词”为宋体小四加粗；摘要内容为楷体小四、1.5 倍行距。",
    "英文题名 Times New Roman 三号加粗；ABSTRACT 与 KEY WORDS 为 Times New Roman 小四加粗大写；英文内容 Times New Roman 小四，两端对齐。",
    "目录标题黑体三号；目录内容为宋体，排版匀称，最好一页放下。",
    "正文标题使用黑体加粗、1.5 倍行距、左对齐，只编到三级；一级小三，二级四号，三级小四。正文为宋体小四、1.5 倍行距、首行缩进 2 字符。",
    "从中文摘要至正文结束应有页眉“南华大学语言文学学院202X届本科毕业论文”；正文页码格式为“第X页，共N页”。",
    "参考文献标题黑体三号加粗左对齐；参考文献不少于 15 条，文献正文宋体五号、1.5 倍行距，标点为全角。"
  ]
};

const STANDARD_SAMPLES = {
  task: [
    { label: "固定校名", text: "南 华 大 学", css: "font-family: LiSu, 隶书; font-size: 42pt; text-align: center;" },
    { label: "任务书标题", text: "本科毕业论文（设计）任务书", css: "font-family: SimSun, 宋体; font-size: 22pt; text-align: center;" },
    { label: "正文内容", text: "论文内容及要求段落文字。首行缩进两个字符，使用宋体小四，1.5 倍行距，不加粗。", css: "font-family: SimSun, 宋体; font-size: 12pt; line-height: 1.5; text-indent: 2em;" }
  ],
  proposal: [
    { label: "开题报告标题", text: "南华大学本科毕业论文（设计）开题报告", css: "font-family: SimSun, 宋体; font-size: 14pt; font-weight: 700; text-align: center;" },
    { label: "表格填写文字", text: "本21汉语言02班", css: "font-family: SimSun, 宋体; font-size: 10.5pt;" },
    { label: "正文内容", text: "研究意义、研究内容、进度安排等正文文字。首行缩进两个字符，宋体小四，1.5 倍行距。", css: "font-family: SimSun, 宋体; font-size: 12pt; line-height: 1.5; text-indent: 2em;" }
  ],
  thesis: [
    { label: "中文摘要标题", text: "摘  要", css: "font-family: SimHei, 黑体; font-size: 16pt; font-weight: 700; text-align: center;" },
    { label: "摘要正文", text: "本论文以……为研究对象，正文使用楷体小四，1.5 倍行距。", css: "font-family: KaiTi, 楷体; font-size: 12pt; line-height: 1.5;" },
    { label: "一级标题", text: "1弗洛伊德的精神分析理论", css: "font-family: SimHei, 黑体; font-size: 15pt; font-weight: 700; line-height: 1.5; text-align: left;" },
    { label: "二级标题", text: "2.1《白鹿原》中女性形象本我的表现", css: "font-family: SimHei, 黑体; font-size: 14pt; font-weight: 700; line-height: 1.5; text-align: left;" },
    { label: "三级标题", text: "2.2.1田小娥：释放本我的欲望", css: "font-family: SimHei, 黑体; font-size: 12pt; font-weight: 700; line-height: 1.5; text-align: left;" },
    { label: "正文段落", text: "正文段落使用宋体小四，1.5 倍行距，首行缩进两个字符。", css: "font-family: SimSun, 宋体; font-size: 12pt; line-height: 1.5; text-indent: 2em;" },
    { label: "参考文献", text: "[1] 作者.书名[M].出版城市：出版社，出版年.", css: "font-family: SimSun, 宋体; font-size: 10.5pt; line-height: 1.5;" }
  ]
};

const TYPE_LABELS = { auto: "自动识别", task: "任务书", proposal: "开题报告", thesis: "论文正文" };
const els = {
  fileInput: document.querySelector("#fileInput"),
  pickFile: document.querySelector("#pickFile"),
  dropZone: document.querySelector("#dropZone"),
  docType: document.querySelector("#docType"),
  scoreValue: document.querySelector("#scoreValue"),
  scoreHelp: document.querySelector("#scoreHelp"),
  ruleSummary: document.querySelector("#ruleSummary"),
  emptyState: document.querySelector("#emptyState"),
  summaryGrid: document.querySelector("#summaryGrid"),
  fileName: document.querySelector("#fileName"),
  detectedType: document.querySelector("#detectedType"),
  paragraphCount: document.querySelector("#paragraphCount"),
  issueCount: document.querySelector("#issueCount"),
  issueList: document.querySelector("#issueList"),
  documentPreview: document.querySelector("#documentPreview"),
  standardIntro: document.querySelector("#standardIntro"),
  standardSamples: document.querySelector("#standardSamples"),
  commentRules: document.querySelector("#commentRules"),
  downloadReport: document.querySelector("#downloadReport"),
  engineStatus: document.querySelector("#engineStatus")
};

let currentResult = null;

renderRuleSummary("thesis");
renderStandard("thesis");

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.toggle("active", item === button));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    document.querySelector(`#${button.dataset.tab}Panel`).classList.add("active");
  });
});

els.pickFile.addEventListener("click", () => els.fileInput.click());
els.fileInput.addEventListener("change", () => {
  const file = els.fileInput.files[0];
  if (file) handleFile(file);
});

els.docType.addEventListener("change", () => {
  renderRuleSummary(els.docType.value === "auto" ? "thesis" : els.docType.value);
  if (currentResult) rerunCurrent();
});

els.dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  els.dropZone.classList.add("dragover");
});
els.dropZone.addEventListener("dragleave", () => els.dropZone.classList.remove("dragover"));
els.dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  els.dropZone.classList.remove("dragover");
  const file = event.dataTransfer.files[0];
  if (file) handleFile(file);
});

els.downloadReport.addEventListener("click", () => {
  if (!currentResult) return;
  const blob = new Blob([buildReportHtml(currentResult)], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${currentResult.fileName.replace(/\.docx$/i, "")}-格式校对报告.html`;
  a.click();
  URL.revokeObjectURL(url);
});

async function rerunCurrent() {
  if (!currentResult?.file) return;
  await handleFile(currentResult.file);
}

async function handleFile(file) {
  setStatus("正在解析 Word 文件...");
  try {
    if (!/\.docx$/i.test(file.name)) throw new Error("请上传 Word 的 .docx 文件，暂不支持 .doc、PDF 或 WPS 专有格式。");
    const parts = await unzipDocx(file);
    const docXml = await readXmlPart(parts, "word/document.xml");
    const stylesXml = await readXmlPart(parts, "word/styles.xml");
    const relsXml = await readXmlPart(parts, "word/_rels/document.xml.rels").catch(() => "");
    const commentsXml = await readXmlPart(parts, "word/comments.xml").catch(() => "");
    const headerFooterXmls = await readRelatedXmlParts(parts, relsXml, /header|footer/);
    const model = parseDocx(docXml, stylesXml, commentsXml, headerFooterXmls);
    const selected = els.docType.value;
    const type = selected === "auto" ? detectType(model) : selected;
    const issues = runChecks(model, type);
    const score = calculateScore(issues, model.paragraphs.length);
    currentResult = { file, fileName: file.name, type, model, issues, score };
    renderResult(currentResult);
    setStatus("检测完成");
  } catch (error) {
    console.error(error);
    setStatus("解析失败");
    els.issueList.innerHTML = `<div class="issue-card"><div class="issue-head"><strong>文件解析失败</strong><span class="badge">错误</span></div><p>${escapeHtml(error.message || String(error))}</p><p>请确认上传的是未加密的 .docx 文件。</p></div>`;
    els.emptyState.classList.add("hidden");
  }
}

function setStatus(text) {
  els.engineStatus.textContent = text;
}

async function unzipDocx(file) {
  const buffer = await file.arrayBuffer();
  const view = new DataView(buffer);
  const eocd = findSignature(view, 0x06054b50, Math.max(0, buffer.byteLength - 66000), buffer.byteLength - 22);
  if (eocd < 0) throw new Error("没有找到 DOCX 的 ZIP 目录结构。");
  const entryCount = view.getUint16(eocd + 10, true);
  const centralOffset = view.getUint32(eocd + 16, true);
  const entries = new Map();
  let ptr = centralOffset;
  for (let i = 0; i < entryCount; i += 1) {
    if (view.getUint32(ptr, true) !== 0x02014b50) throw new Error("DOCX 中央目录损坏。");
    const compression = view.getUint16(ptr + 10, true);
    const compressedSize = view.getUint32(ptr + 20, true);
    const uncompressedSize = view.getUint32(ptr + 24, true);
    const nameLength = view.getUint16(ptr + 28, true);
    const extraLength = view.getUint16(ptr + 30, true);
    const commentLength = view.getUint16(ptr + 32, true);
    const localOffset = view.getUint32(ptr + 42, true);
    const name = decodeUtf8(buffer.slice(ptr + 46, ptr + 46 + nameLength));
    entries.set(name, { compression, compressedSize, uncompressedSize, localOffset });
    ptr += 46 + nameLength + extraLength + commentLength;
  }
  return { buffer, view, entries };
}

function findSignature(view, signature, start, end) {
  for (let i = end; i >= start; i -= 1) {
    if (view.getUint32(i, true) === signature) return i;
  }
  return -1;
}

async function readXmlPart(zip, name) {
  const entry = zip.entries.get(name);
  if (!entry) throw new Error(`缺少 ${name}`);
  const { buffer, view } = zip;
  const ptr = entry.localOffset;
  if (view.getUint32(ptr, true) !== 0x04034b50) throw new Error(`${name} 本地文件头损坏。`);
  const nameLength = view.getUint16(ptr + 26, true);
  const extraLength = view.getUint16(ptr + 28, true);
  const dataStart = ptr + 30 + nameLength + extraLength;
  const compressed = buffer.slice(dataStart, dataStart + entry.compressedSize);
  if (entry.compression === 0) return decodeUtf8(compressed);
  if (entry.compression !== 8) throw new Error(`${name} 使用了暂不支持的压缩方式。`);
  const data = await inflateRaw(compressed);
  return decodeUtf8(data);
}

async function readRelatedXmlParts(zip, relsXml, kindRegex) {
  if (!relsXml) return [];
  const doc = new DOMParser().parseFromString(relsXml, "application/xml");
  const rels = Array.from(doc.getElementsByTagNameNS("*", "Relationship"));
  const parts = [];
  for (const rel of rels) {
    const type = rel.getAttribute("Type") || "";
    const target = rel.getAttribute("Target") || "";
    if (!kindRegex.test(type) || !target) continue;
    const name = target.startsWith("/") ? target.slice(1) : `word/${target.replace(/^(\.\.\/)+/, "")}`;
    const xml = await readXmlPart(zip, name).catch(() => "");
    if (xml) parts.push({ name, xml, source: target.includes("footer") ? "footer" : "header" });
  }
  return parts;
}

async function inflateRaw(data) {
  if (!("DecompressionStream" in window)) throw new Error("当前浏览器不支持本地解压 DOCX。请使用新版 Chrome 或 Edge。");
  for (const format of ["deflate-raw", "deflate"]) {
    try {
      const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream(format));
      return await new Response(stream).arrayBuffer();
    } catch (error) {
      if (format === "deflate") throw error;
    }
  }
}

function decodeUtf8(buffer) {
  return new TextDecoder("utf-8").decode(buffer);
}

function parseDocx(docXml, stylesXml, commentsXml, headerFooterXmls = []) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(docXml, "application/xml");
  const stylesDoc = stylesXml ? parser.parseFromString(stylesXml, "application/xml") : null;
  const styles = parseStyles(stylesDoc);
  const comments = parseComments(commentsXml ? parser.parseFromString(commentsXml, "application/xml") : null);
  let currentPage = 1;
  const paragraphs = Array.from(doc.getElementsByTagNameNS("*", "p")).map((p, index) => {
    const parsed = parseParagraph(p, index, styles, "body", "", currentPage);
    currentPage += paragraphPageBreakCount(p);
    return parsed;
  }).filter((p) => p.text.trim());
  const headerFooterParagraphs = headerFooterXmls.flatMap((part) => {
    const partDoc = parser.parseFromString(part.xml, "application/xml");
    return Array.from(partDoc.getElementsByTagNameNS("*", "p"))
      .map((p, index) => parseParagraph(p, index, styles, part.source, part.name))
      .filter((p) => p.text.trim());
  });
  const allText = paragraphs.map((p) => p.text).join("\n");
  return { paragraphs, headerFooterParagraphs, headerFooterXmls, allText, styles, comments };
}

function parseStyles(stylesDoc) {
  const styles = new Map();
  styles.defaults = { run: {}, para: {} };
  if (!stylesDoc) return styles;
  const docDefaults = child(stylesDoc.documentElement, "docDefaults");
  if (docDefaults) {
    styles.defaults = {
      run: readRunProps(child(child(docDefaults, "rPrDefault"), "rPr")),
      para: readParaProps(child(child(docDefaults, "pPrDefault"), "pPr"))
    };
  }
  Array.from(stylesDoc.getElementsByTagNameNS("*", "style")).forEach((style) => {
    const id = attr(style, "styleId");
    if (!id) return;
    const rPr = child(style, "rPr");
    const pPr = child(style, "pPr");
    styles.set(id, {
      id,
      name: attr(child(style, "name"), "val"),
      basedOn: attr(child(style, "basedOn"), "val"),
      run: readRunProps(rPr),
      para: readParaProps(pPr)
    });
  });
  return styles;
}

function parseComments(commentsDoc) {
  if (!commentsDoc) return [];
  return Array.from(commentsDoc.getElementsByTagNameNS("*", "comment")).map((comment) => textOf(comment)).filter(Boolean);
}

function parseParagraph(p, index, styles, source = "body", partName = "", page = null) {
  const pPr = child(p, "pPr");
  const styleId = attr(child(pPr, "pStyle"), "val");
  const styleChain = resolveStyleChain(styles, styleId);
  const stylePara = Object.assign({}, styles.defaults?.para || {}, ...styleChain.map((s) => s.para || {}));
  const styleRun = Object.assign({}, styles.defaults?.run || {}, ...styleChain.map((s) => s.run || {}));
  const directPara = readParaProps(pPr);
  const runs = Array.from(p.getElementsByTagNameNS("*", "r")).map((r) => parseRun(r, styleRun)).filter((run) => run.text);
  const text = runs.map((run) => run.text).join("");
  const para = { ...stylePara, ...directPara };
  const runSummary = summarizeRuns(runs);
  const pageBreakCount = paragraphPageBreakCount(p);
  return { index, text, styleId, para, runs, run: runSummary, comments: [], source, partName, page, pageBreakCount };
}

function paragraphPageBreakCount(p) {
  return Array.from(p.getElementsByTagNameNS("*", "lastRenderedPageBreak")).length
    + Array.from(p.getElementsByTagNameNS("*", "br")).filter((br) => attr(br, "type") === "page").length;
}

function parseRun(r, styleRun) {
  const direct = readRunProps(child(r, "rPr"));
  return { text: textOf(r), props: { ...styleRun, ...direct } };
}

function summarizeRuns(runs) {
  const fields = ["font", "sizePt", "bold", "italic"];
  const summary = {};
  for (const field of fields) {
    const weights = new Map();
    runs.forEach((run) => {
      const value = field === "font" ? effectiveFont(run) : run.props[field];
      if (value === undefined || value === "") return;
      if (field === "sizePt" && isLowSignalRun(run)) return;
      const key = String(value);
      weights.set(key, (weights.get(key) || 0) + textWeight(run.text));
    });
    const best = Array.from(weights.entries()).sort((a, b) => b[1] - a[1])[0];
    if (best) summary[field] = field === "sizePt" ? Number(best[0]) : best[0] === "true" ? true : best[0] === "false" ? false : best[0];
  }
  return summary;
}

function textWeight(text) {
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  return cjk ? cjk * 2 : Math.max(1, text.trim().length);
}

function isLowSignalRun(run) {
  const text = (run.text || "").trim();
  if (!text) return true;
  if (!/[\u4e00-\u9fa5A-Za-z0-9]/.test(text)) return true;
  if (/^[\[\]\(\)（）【】、，。；;:：,.·\s-]+$/.test(text)) return true;
  return false;
}

function readRunProps(rPr) {
  if (!rPr) return {};
  const fonts = child(rPr, "rFonts");
  const sz = child(rPr, "sz");
  const props = {
    font: attr(fonts, "eastAsia") || attr(fonts, "ascii") || attr(fonts, "hAnsi"),
    fontEastAsia: attr(fonts, "eastAsia"),
    fontAscii: attr(fonts, "ascii") || attr(fonts, "hAnsi"),
    sizePt: attr(sz, "val") ? Number(attr(sz, "val")) / 2 : undefined
  };
  const bold = child(rPr, "b");
  const italic = child(rPr, "i");
  if (bold) props.bold = attr(bold, "val") !== "0" && attr(bold, "val") !== "false";
  if (italic) props.italic = attr(italic, "val") !== "0" && attr(italic, "val") !== "false";
  return removeEmpty(props);
}

function effectiveFont(run) {
  const text = run.text || "";
  if (/^[\x00-\x7F\s\d.,;:'"!?()\-]+$/.test(text) && run.props.fontAscii) return run.props.fontAscii;
  return run.props.fontEastAsia || run.props.font || run.props.fontAscii;
}

function readParaProps(pPr) {
  if (!pPr) return {};
  const spacing = child(pPr, "spacing");
  const ind = child(pPr, "ind");
  const jc = child(pPr, "jc");
  return removeEmpty({
    align: attr(jc, "val"),
    line: attr(spacing, "line") ? Number(attr(spacing, "line")) : undefined,
    firstLine: attr(ind, "firstLine") ? Number(attr(ind, "firstLine")) : undefined,
    firstLineChars: attr(ind, "firstLineChars") ? Number(attr(ind, "firstLineChars")) : undefined
  });
}

function resolveStyleChain(styles, id, seen = new Set()) {
  if (!id || !styles.has(id) || seen.has(id)) return [];
  seen.add(id);
  const style = styles.get(id);
  return [...resolveStyleChain(styles, style.basedOn, seen), style];
}

function attr(node, localName) {
  if (!node) return "";
  const found = Array.from(node.attributes || []).find((item) => item.localName === localName);
  return found ? found.value : "";
}

function child(node, localName) {
  if (!node) return null;
  return Array.from(node.childNodes || []).find((item) => item.nodeType === 1 && item.localName === localName) || null;
}

function textOf(node) {
  if (!node) return "";
  return Array.from(node.getElementsByTagNameNS("*", "t"))
    .filter((t) => !hasAncestor(t, "fldSimple") && !hasAncestor(t, "instrText"))
    .map((t) => t.textContent)
    .join("");
}

function hasAncestor(node, localName) {
  let current = node?.parentNode || null;
  while (current) {
    if (current.localName === localName) return true;
    current = current.parentNode;
  }
  return false;
}

function removeEmpty(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, value]) => value !== undefined && value !== ""));
}

function detectType(model) {
  const text = model.allText;
  if (text.includes("任务书")) return "task";
  if (text.includes("开题报告")) return "proposal";
  return "thesis";
}

function runChecks(model, type) {
  const issues = [];
  commonChecks(model, issues, type);
  if (type === "task") taskChecks(model, issues);
  if (type === "proposal") proposalChecks(model, issues);
  if (type === "thesis") thesisChecks(model, issues);
  return issues;
}

function commonChecks(model, issues, type) {
  const classParas = findParagraphs(model, /班级|专业班级|本\d{2}[\u4e00-\u9fa5]+0?\d班|\d{2}汉语言0?\d班/);
  classParas.forEach((p) => {
    const text = p.text.replace(/\s/g, "");
    const strict = type === "thesis" ? /\d{2}[\u4e00-\u9fa5]+0?\d班/ : /本\d{2}[\u4e00-\u9fa5]+0?\d班/;
    if (/班/.test(text) && !strict.test(text) && !/班级|专业班级/.test(text)) {
      addIssue(issues, p, "班级格式不符合模板", `当前：${p.text}`, type === "thesis" ? "如：21汉语言02班" : "如：本21汉语言02班", "按模板批注统一班级格式。");
    }
  });
  findParagraphs(model, /签名[:：]?[\u4e00-\u9fa5]{2,}/).forEach((p) => {
    addIssue(issues, p, "签名疑似直接打字", `当前：${p.text}`, "手写签名或电子签名，不可用普通文字输入。", "删除打字姓名，改为插入签名图片或手写。");
  });
}

function taskChecks(model, issues) {
  expectText(model, issues, /南\s*华\s*大\s*学/, "缺少或改动固定校名", "保留“南 华 大 学”固定内容。");
  expectText(model, issues, /本科毕业论文（设计）任务书/, "缺少任务书固定标题", "保留“本科毕业论文（设计）任务书”。");
  checkFirstMatchStyle(model, issues, /南\s*华\s*大\s*学/, { font: /隶书|LiSu/i, sizePt: 42, align: "center", tolerancePt: 2 }, "校名格式", "隶书初号，居中");
  checkFirstMatchStyle(model, issues, /本科毕业论文（设计）任务书/, { font: /宋体|SimSun/i, sizePt: 22, align: "center", tolerancePt: 2 }, "任务书标题格式", "宋体二号，居中");
  checkTaskInfoFields(model, issues);
  checkBodyLike(model, issues, /(毕业设计（论文）原始依据|毕业设计（论文）主要内容|毕业设计（论文）基本要求|进度安排)/, "任务书正文", "宋体小四、不加粗、首行缩进2字符、1.5倍行距", {
    skip: isTaskHeadingParagraph,
    font: /宋体|SimSun/i,
    expectedFontName: "宋体",
    tolerancePt: 1
  });
  checkTaskReferences(model, issues);
  const refs = referenceItems(model, /^主要参考文献$|^参考文献$/);
  const refCount = referenceCount(refs);
  if (refCount && (refCount < 5 || refCount > 10)) {
    addIssue(issues, refs[0], "任务书参考文献数量需复核", `当前识别 ${refCount} 条`, "建议专著1-2本，其他文献4-8篇。", "按学校建议控制参考文献数量和类型。", "review");
  }
}

function proposalChecks(model, issues) {
  expectText(model, issues, /南华大学本科毕业论文（设计）开题报告/, "缺少开题报告标题", "保留模板标题。");
  checkFirstMatchStyle(model, issues, /南华大学本科毕业论文（设计）开题报告/, { font: /宋体|SimSun/i, sizePt: 14, bold: true, align: "center" }, "开题报告标题格式", "宋体四号、加粗、居中");
  ["设计（论文）题目来源", "设计（论文）题目类型", "指导教师意见"].forEach((label) => {
    expectText(model, issues, new RegExp(label), `缺少“${label}”`, `保留并填写“${label}”。`);
  });
  checkOption(model, issues, /设计（论文）题目来源|教师科研课题|生产实际|大学生创新实验|其他/, ["教师科研课题", "生产实际", "大学生创新实验", "其他"], "题目来源需从模板选项中选择");
  checkOption(model, issues, /设计（论文）题目类型|工程设计类|理论研究类|实验研究类|软件设计类|调查研究类|其他/, ["工程设计类", "理论研究类", "实验研究类", "软件设计类", "调查研究类", "其他"], "题目类型需从模板选项中选择");
  checkProposalHeadings(model, issues);
  checkBodyLike(model, issues, /(研究意义|研究内容|预期目标|研究重点|研究难点|进度安排|所需条件)/, "开题报告正文", "宋体小四、不加粗、首行缩进2字符、1.5倍行距", {
    skip: isProposalHeadingParagraph,
    font: /宋体|SimSun/i,
    expectedFontName: "宋体",
    tolerancePt: 1,
    limit: 32
  });
}

function thesisChecks(model, issues) {
  [
    ["南华大学学位论文原创性声明", /南华大学学位论文原创性声明/],
    ["南华大学学位论文版权使用授权书", /南华大学学位论文版权使用授权书/],
    ["摘要", /摘\s*要/],
    ["关键词", /关键词/],
    ["ABSTRACT", /ABSTRACT/],
    ["KEY WORDS", /KEY\s*WORDS/],
    ["目录", /目\s*录/],
    ["参考文献", /参考文献/]
  ].forEach(([label, regex]) => {
    expectText(model, issues, regex, `缺少“${label}”`, `论文正文模板要求包含“${label}”。`);
  });
  const thesisRegions = getThesisRegions(model);
  checkAbstractStyle(model, issues);
  checkAbstractPageSeparation(model, issues);
  checkTocStyle(model, issues, thesisRegions);
  checkHeadingStyles(model, issues, thesisRegions);
  checkThesisBody(model, issues, thesisRegions);
  findParagraphs(model, /^关键词[:：]/).forEach((p) => {
    if (!/[；;]/.test(p.text)) {
      addIssue(issues, p, "关键词分隔符不规范", `当前：${p.text}`, "关键词之间用分号分隔。", "改为“关键词：精神分析法；《白鹿原》；女性形象”。");
    }
    const words = p.text.replace(/^关键词[:：]/, "").split(/[；;]/).map((x) => x.trim()).filter(Boolean);
    if (words.some((word) => word.length > 12)) {
      addIssue(issues, p, "关键词应为词语而非短语", `当前：${p.text}`, "关键词要词不要短语。", "保留3-5个核心名词或术语。", "review");
    }
  });
  const refs = referenceItems(model);
  const refCount = referenceCount(refs);
  if (refCount < 15) {
    const anchor = findFirst(model, /参考文献/) || model.paragraphs.at(-1);
    addIssue(issues, anchor, "参考文献数量不足", `当前识别 ${refCount} 条`, "论文正文参考文献不少于15条。", "补足参考文献，并按正文注释顺序排列。");
  }
  refs.forEach((p) => {
    if (/[A-Z]\]/.test(p.text) === false && /\[[0-9]+\]/.test(p.text)) {
      addIssue(issues, p, "参考文献类型标识需复核", `当前：${p.text}`, "文献类型如 [M]、[J]、[N]、[D] 使用大写字母。", "按模板示例统一参考文献格式。", "review");
    }
  });
  checkHeaderFooter(model, issues);
}

function checkBodyLike(model, issues, anchorRegex, label, expected, options = {}) {
  const start = model.paragraphs.findIndex((p) => !isTocParagraph(p) && anchorRegex.test(p.text.trim()));
  if (start < 0) return;
  const fontRegex = options.font || /宋体|SimSun/i;
  const expectedFontName = options.expectedFontName || "宋体";
  const tolerancePt = options.tolerancePt ?? 0.75;
  const sample = model.paragraphs
    .slice(start + 1, options.limit || 24)
    .filter((p) => p.text.length > 15 && !isTocParagraph(p) && !isHeadingParagraph(p) && !/^参考文献|^致\s*谢/.test(p.text.trim()))
    .filter((p) => !options.skip || !options.skip(p));
  sample.forEach((p) => {
    const missing = [];
    if (p.run.font && !fontMatches(p.run.font, fontRegex)) missing.push(`字体为 ${p.run.font}，不是${expectedFontName}`);
    if (p.run.sizePt && Math.abs(p.run.sizePt - 12) > tolerancePt) missing.push(`字号为 ${p.run.sizePt}pt，不是小四`);
    if (p.run.bold === true) missing.push("正文不应加粗");
    if (p.para.line && Math.abs(p.para.line - 360) > 20) missing.push("行距不是1.5倍");
    if (!hasFirstLineIndent(p)) missing.push("未检测到首行缩进2字符");
    if (missing.length) addIssue(issues, p, `${label}格式需校对`, missing.join("；"), expected, "按模板批注调整段落字体、字号、缩进和行距。");
  });
}

function checkTaskInfoFields(model, issues) {
  const firstBodyHeading = model.paragraphs.findIndex((p) => /毕业设计（论文）原始依据|毕业设计（论文）主要内容/.test(p.text));
  const infoRegion = firstBodyHeading > 0 ? model.paragraphs.slice(0, firstBodyHeading) : model.paragraphs.slice(0, 18);
  infoRegion.filter((p) => /^(题\s*目|学\s*院|学生姓名|专业班级|指导教师|职\s*称)|(?:题\s*目|学\s*院|学生姓名|专业班级|指导教师|职\s*称)\s*[:：]/.test(p.text.trim())).forEach((p) => {
    const missing = [];
    if (p.run.font && !fontMatches(p.run.font, /宋体|SimSun/i)) missing.push(`字体为 ${p.run.font}，不是宋体`);
    if (p.run.sizePt && Math.abs(p.run.sizePt - 18) > 2) missing.push(`字号为 ${p.run.sizePt}pt，不是小二`);
    if (missing.length) addIssue(issues, p, "任务书填写栏格式需校对", missing.join("；"), "题目、学院、学生姓名、专业班级、指导教师等填写区域使用宋体小二。", "按模板中图3样式调整填写栏文字。");
  });
}

function checkTaskReferences(model, issues) {
  const title = findFirst(model, /^主要参考文献$|^参考文献$/);
  if (title) {
    const missing = [];
    if (title.run.font && !fontMatches(title.run.font, /宋体|SimSun|Times New Roman/i)) missing.push(`字体为 ${title.run.font}，不是正文标题常用字体`);
    if (title.run.sizePt && Math.abs(title.run.sizePt - 12) > 1.5) missing.push(`字号为 ${title.run.sizePt}pt，不是小四`);
    if (title.para.line && Math.abs(title.para.line - 360) > 60) missing.push("行距不是1.5倍");
    if (missing.length) addIssue(issues, title, "任务书参考文献标题格式需校对", missing.join("；"), "“主要参考文献”按任务书正文标题处理，允许加粗，字号按小四附近宽松判断。", "按正文标题样式调整参考文献标题。");
  }

  referenceItems(model, /^主要参考文献$|^参考文献$/).forEach((p) => {
    const missing = [];
    if (p.run.font && !fontMatches(p.run.font, /宋体|SimSun|Times New Roman/i)) missing.push(`字体为 ${p.run.font}，不是宋体`);
    if (p.run.sizePt && Math.abs(p.run.sizePt - 12) > 1) missing.push(`字号为 ${p.run.sizePt}pt，不是小四`);
    if (p.run.bold === true) missing.push("参考文献条目不应加粗");
    if (p.para.line && Math.abs(p.para.line - 360) > 60) missing.push("行距不是1.5倍");
    if (missing.length) addIssue(issues, p, "任务书参考文献格式需校对", missing.join("；"), "参考文献条目按任务书正文内容处理：宋体小四、不加粗、1.5倍行距。", "按正文内容样式调整参考文献条目。");
  });
}

function checkProposalHeadings(model, issues) {
  model.paragraphs.filter(isProposalHeadingParagraph).forEach((p) => {
    const missing = [];
    if (p.run.font && !fontMatches(p.run.font, /宋体|SimSun/i)) missing.push(`字体为 ${p.run.font}，不是宋体`);
    if (p.run.sizePt && Math.abs(p.run.sizePt - 12) > 1) missing.push(`字号为 ${p.run.sizePt}pt，不是小四`);
    if (p.para.line && Math.abs(p.para.line - 360) > 30) missing.push("行距不是1.5倍");
    if (missing.length) addIssue(issues, p, "开题报告标题格式需校对", missing.join("；"), "表内板块标题使用宋体小四、1.5倍行距，可加粗。", "保留标题加粗，只调整字体、字号和行距。");
  });
}

function checkAbstractStyle(model, issues) {
  const abstract = findFirst(model, /^摘\s*要[:：]/);
  if (abstract) {
    const missing = [];
    const first = firstTextRun(abstract);
    if (abstract.run.sizePt && Math.abs(abstract.run.sizePt - 12) > 0.5) missing.push(`字号为 ${abstract.run.sizePt}pt，不是小四`);
    if (abstract.para.line && Math.abs(abstract.para.line - 360) > 20) missing.push("行距不是1.5倍");
    if (first && first.props.bold !== true) missing.push("“摘要”标识未加粗");
    if (abstract.run.font && !fontMatches(abstract.run.font, /楷体|KaiTi/i)) missing.push(`摘要内容字体为 ${abstract.run.font}，不是楷体`);
    if (missing.length) addIssue(issues, abstract, "中文摘要格式需校对", missing.join("；"), "“摘要”标识加粗，摘要内容楷体小四、1.5倍行距。", "按模板批注调整中文摘要段落。");
  } else {
    checkFirstMatchStyle(model, issues, /^摘\s*要$/, { font: /黑体|SimHei/i, sizePt: 16, align: "center" }, "中文摘要标题格式", "黑体三号，居中");
  }

  findParagraphs(model, /^(ABSTRACT|KEY WORDS)[:：]/).forEach((p) => {
    const first = firstTextRun(p);
    const missing = [];
    if (p.run.sizePt && Math.abs(p.run.sizePt - 12) > 0.5) missing.push(`字号为 ${p.run.sizePt}pt，不是小四`);
    if (first && first.props.bold !== true) missing.push("英文标识未加粗");
    if (!/^[A-Z\s]+[:：]/.test(p.text)) missing.push("英文标识需大写");
    if (missing.length) addIssue(issues, p, "英文摘要格式需校对", missing.join("；"), "ABSTRACT 和 KEY WORDS 使用小四、加粗、大写；英文内容小四、两端对齐。", "按模板批注调整英文摘要和关键词格式。");
  });
}

function checkAbstractPageSeparation(model, issues) {
  const cn = findFirst(model, /^摘\s*要[:：]/) || findFirst(model, /^摘\s*要$/);
  const en = findFirst(model, /^(ABSTRACT|Female images|[A-Z][A-Za-z\s]+from the perspective)/);
  if (!cn || !en) return;
  const between = model.paragraphs.filter((p) => p.index >= cn.index && p.index < en.index);
  const hasExplicitBreak = between.some((p) => p.page !== null && p.page < en.page) || en.page > cn.page;
  if (!hasExplicitBreak) {
    addIssue(issues, en, "中英文摘要分页需校对", "未识别到中文摘要与英文摘要之间的分页。", "中文摘要和英文摘要不能同时出现在同一页，应分页排版。", "在英文题名或英文摘要前插入分页符，确保中英文摘要分处不同页面。", "review");
  }
}

function checkTocStyle(model, issues, regions) {
  const title = findFirst(model, /^目\s*录$/);
  if (title) {
    const missing = [];
    if (title.run.font && !fontMatches(title.run.font, /黑体|SimHei/i)) missing.push(`字体为 ${title.run.font}，不是黑体`);
    if (title.run.sizePt && Math.abs(title.run.sizePt - 16) > 1) missing.push(`字号为 ${title.run.sizePt}pt，不是三号`);
    if (title.run.bold !== true) missing.push("目录标题未加粗");
    if (title.para.align && !alignMatches(title.para.align, "center")) missing.push(`对齐方式为 ${title.para.align}，不是居中`);
    if (missing.length) addIssue(issues, title, "目录标题格式需校对", missing.join("；"), "“目录”二字为黑体三号、加粗、居中。", "按模板要求调整目录标题。");
  }

  if (!regions || regions.tocStart < 0 || regions.bodyStart < 0) return;
  const tocItems = model.paragraphs.slice(regions.tocStart + 1, regions.bodyStart).filter((p) => p.text.trim());
  const tocPages = new Set(tocItems.map((p) => p.page).filter(Boolean));
  if (tocPages.size > 1) {
    addIssue(issues, tocItems[0], "目录页数需复核", `当前目录可能跨 ${tocPages.size} 页。`, "目录内容尽量一页放下；放不下时可灵活调整字号、行距和间距。", "在保持清晰的前提下压缩目录字号、行距或段前段后。", "review");
  }
  tocItems.forEach((p) => {
    const missing = [];
    if (p.run.font && !fontMatches(p.run.font, /宋体|SimSun/i)) missing.push(`字体为 ${p.run.font}，不是宋体`);
    if (p.run.sizePt && Math.abs(p.run.sizePt - 12) > 1.5) missing.push(`字号为 ${p.run.sizePt}pt，建议小四附近`);
    if (p.para.line && Math.abs(p.para.line - 360) > 80) missing.push("行距与1.5倍差异较大");
    if (missing.length) addIssue(issues, p, "目录内容格式需复核", missing.join("；"), "目录具体内容一般为宋体小四、1.5倍行距；为控制在一页内可灵活调整。", "优先保证目录排版匀称、一页内放下。", "review");
  });
}

function checkHeadingStyles(model, issues, regions = null) {
  model.paragraphs.filter((p, index) => {
    if (isTocParagraph(p) || !isHeadingParagraph(p)) return false;
    if (!regions) return true;
    if (regions.bodyStart < 0) return false;
    return index >= regions.bodyStart && index < regions.bodyEnd;
  }).forEach((p) => {
    const text = p.text.trim();
    const numbering = headingNumberInfo(text);
    const level = headingLevel(text);
    const hasNumber = /^\d/.test(text);
    const expectedSize = level === 1 ? 15 : level === 2 ? 14 : 12;
    const expectedLabel = level === 1 ? "小三" : level === 2 ? "四号" : "小四";
    const missing = [];
    if (numbering.level > 3) missing.push(`“${numbering.number}”是四级或更低层级标题，论文标题最多只能编到三级`);
    if (numbering.level === 1 && numbering.hasTrailingDot) missing.push(`一级标题“${numbering.number}${numbering.trailingDot}”后面不要加点，应写作“${numbering.number} 标题”或“${numbering.number}标题”`);
    if (p.run.font && !fontMatches(p.run.font, /黑体|SimHei/i)) missing.push(`字体为 ${p.run.font}，不是黑体`);
    if (p.run.bold !== true) missing.push("标题未加粗");
    if (hasNumber && p.run.sizePt && Math.abs(p.run.sizePt - expectedSize) > 1) missing.push(`字号为 ${p.run.sizePt}pt，建议为${expectedLabel}`);
    if (p.para.line && Math.abs(p.para.line - 360) > 20) missing.push("行距不是1.5倍");
    if (p.para.align && !alignMatches(p.para.align, "left")) missing.push(`对齐方式为 ${p.para.align}，不是左对齐`);
    if (isHeadingAtPageEnd(model, p)) missing.push("标题后下一段已进入新页面，需确认标题是否位于页面最后一行；若标题落在页末，应移到下一页");
    if (p.pageBreakCount > 0) missing.push("标题所在段落检测到分页符，需确认分页位置是否规范");
    if (missing.length) addIssue(issues, p, "正文标题格式需校对", missing.join("；"), "标题最多编到三级；一级标题标码后不加点；一级黑体加粗小三，二级黑体加粗四号，三级黑体加粗小四；均为1.5倍行距、左对齐。标题位于页面最后一行时应移到下一页。", "按标题层级调整编号、字体、字号、加粗、对齐和行距；若标题落在页末，请在标题前分页。");
  });
}

function isHeadingAtPageEnd(model, heading) {
  if (!heading.page) return false;
  const index = model.paragraphs.findIndex((p) => p.index === heading.index && p.text === heading.text);
  if (index < 0) return false;
  const next = model.paragraphs.slice(index + 1).find((p) => p.text.trim());
  return Boolean(next?.page && next.page > heading.page);
}

function checkThesisBody(model, issues, regions) {
  if (!regions || regions.bodyStart < 0) {
    addGlobalReview(issues, "正文区域需复核", "未能准确定位论文正文“引言”起点。", "正文格式只应从真正的“引言”后开始检测，不包含封面、声明、摘要、目录、参考文献和致谢。");
    return;
  }

  model.paragraphs.slice(regions.bodyStart + 1, regions.bodyEnd).forEach((p) => {
    const text = p.text.trim();
    if (text.length <= 15) return;
    if (isTocParagraph(p) || isHeadingParagraph(p) || isThesisNonBodyParagraph(p)) return;
    if (isQuotationOrInterviewParagraph(p)) {
      checkQuotationOrInterviewParagraph(p, issues);
      return;
    }
    const missing = [];
    if (p.run.font && !fontMatches(p.run.font, /宋体|SimSun/i)) missing.push(`字体为 ${p.run.font}，不是宋体`);
    if (p.run.sizePt && Math.abs(p.run.sizePt - 12) > 1) missing.push(`字号为 ${p.run.sizePt}pt，不是小四`);
    if (p.run.bold === true) missing.push("正文不应加粗");
    if (p.para.line && Math.abs(p.para.line - 360) > 20) missing.push("行距不是1.5倍");
    if (!hasFirstLineIndent(p)) missing.push("未检测到首行缩进2字符");
    if (missing.length) addIssue(issues, p, "论文正文格式需校对", missing.join("；"), "正文普通段落为宋体小四、1.5倍行距、首行缩进2字符，不加粗。", "仅调整正文普通段落；封面、目录、标题、参考文献和致谢不套用此规则。");
  });
}

function checkQuotationOrInterviewParagraph(p, issues) {
  const suggestions = [];
  if (p.run.font && !fontMatches(p.run.font, /宋体|SimSun/i)) suggestions.push(`当前字体为 ${p.run.font}，建议全文格式统一时改为宋体`);
  if (p.run.sizePt && Math.abs(p.run.sizePt - 12) > 1.5) suggestions.push(`当前字号为 ${p.run.sizePt}pt，建议与正文小四保持协调`);
  if (p.para.line && Math.abs(p.para.line - 360) > 60) suggestions.push("行距与1.5倍差异较大，建议复核");
  if (suggestions.length) {
    addIssue(issues, p, "引用或访谈材料格式建议", suggestions.join("；"), "访谈内容、例证材料、文献征引等可根据论文排版需要灵活处理，不作为硬性错误；建议与正文格式协调。", "如需统一版面，可改为宋体小四、1.5倍行距；若作为长引文或访谈节选保留特殊字体，也可人工确认。", "review");
  }
}

function checkHeaderFooter(model, issues) {
  const headerText = model.headerFooterParagraphs.filter((p) => p.source === "header").map((p) => p.text).join("\n");
  const footerText = model.headerFooterParagraphs.filter((p) => p.source === "footer").map((p) => p.text).join("\n");
  const footerXml = (model.headerFooterXmls || []).filter((p) => p.source === "footer").map((p) => p.xml).join("\n");
  if (!/南华大学语言文学学院20\d{2}届本科毕业论文/.test(headerText)) {
    addGlobalReview(issues, "页眉内容需复核", "未在页眉中识别到规范文字。", "中文摘要至正文结束每页页眉为“南华大学语言文学学院202X届本科毕业论文”，宋体五号，居中。");
  }
  if (!(/第/.test(footerText) && /共/.test(footerText) && /页/.test(footerText) && /PAGE/.test(footerXml))) {
    addGlobalReview(issues, "页码格式需复核", "未完整识别到“第X页，共N页”页码字段。", "正文页码从正文第一页开始至正文结束，格式为“第X页，共N页”，中文逗号，居中。");
  }
}

function checkFirstMatchStyle(model, issues, regex, expected, title, expectedText) {
  const p = findFirst(model, regex);
  if (!p) return;
  const missing = [];
  const tolerancePt = expected.tolerancePt ?? 0.75;
  if (expected.font && p.run.font && !fontMatches(p.run.font, expected.font)) missing.push(`字体：${p.run.font}`);
  if (expected.sizePt && p.run.sizePt && Math.abs(p.run.sizePt - expected.sizePt) > tolerancePt) missing.push(`字号：${p.run.sizePt}pt`);
  if (expected.bold === true && p.run.bold === false) missing.push("未加粗");
  if (expected.align && p.para.align && !alignMatches(p.para.align, expected.align)) missing.push(`对齐：${p.para.align}`);
  if (missing.length) addIssue(issues, p, title, missing.join("；"), expectedText, "按模板批注重新设置该段样式。");
}

function expectText(model, issues, regex, title, expected) {
  if (!model.paragraphs.some((p) => regex.test(p.text))) {
    addGlobalReview(issues, title, "未在正文中识别到该模板内容。", expected);
  }
}

function checkOption(model, issues, markerRegex, options, title) {
  const region = model.paragraphs.filter((p) => markerRegex.test(p.text));
  if (!region.length) return;
  const joined = region.map((p) => p.text).join(" ");
  if (!options.some((option) => joined.includes(option))) {
    addIssue(issues, region[0], title, `当前：${joined}`, `可选：${options.join("、")}`, "按毕业设计管理系统中的选项填写。");
  }
}

function referenceItems(model, titleRegex = /^参考文献$/) {
  const start = Math.max(...model.paragraphs.map((p, index) => titleRegex.test(p.text.trim()) && !isTocParagraph(p) ? index : -1));
  const pool = start >= 0 ? model.paragraphs.slice(start + 1) : model.paragraphs;
  return pool.filter((p) => /^\s*(\[\d+\])+/.test(p.text) && !isTocParagraph(p));
}

function referenceCount(refs) {
  let max = 0;
  refs.forEach((p) => {
    Array.from(p.text.matchAll(/\[(\d+)\]/g)).forEach((match) => {
      max = Math.max(max, Number(match[1]));
    });
  });
  return max || refs.length;
}

function findFirst(model, regex) {
  return model.paragraphs.find((p) => regex.test(p.text));
}

function findParagraphs(model, regex) {
  return model.paragraphs.filter((p) => regex.test(p.text));
}

function hasFirstLineIndent(p) {
  return p.para.firstLineChars >= 180 || p.para.firstLine >= 350 || /^\s{2,}/.test(p.text);
}

function getThesisRegions(model) {
  const tocStart = model.paragraphs.findIndex((p) => /^目\s*录$/.test(p.text.trim()));
  let bodyStart = model.paragraphs.findIndex((p, index) => index > tocStart && /^引言$/.test(p.text.trim()) && !isTocParagraph(p));
  if (bodyStart < 0 && tocStart >= 0) {
    bodyStart = model.paragraphs.findIndex((p, index) => {
      if (index <= tocStart) return false;
      if (isInsideTocBlock(model, index, tocStart)) return false;
      return isHeadingParagraph(p);
    });
  }
  const refStart = model.paragraphs.findIndex((p, index) => index > bodyStart && /^参考文献$/.test(p.text.trim()) && !isTocParagraph(p));
  const ackStart = model.paragraphs.findIndex((p, index) => index > bodyStart && /^(致\s*谢|谢\s*辞)$/.test(p.text.trim()) && !isTocParagraph(p));
  const endCandidates = [refStart, ackStart].filter((index) => index > bodyStart);
  return {
    tocStart,
    bodyStart,
    refStart,
    ackStart,
    bodyEnd: endCandidates.length ? Math.min(...endCandidates) : model.paragraphs.length
  };
}

function isInsideTocBlock(model, index, tocStart) {
  if (tocStart < 0 || index <= tocStart) return false;
  return isLikelyTocEntry(model.paragraphs[index]);
}

function isThesisNonBodyParagraph(p) {
  const text = p.text.trim();
  return /^参考文献$/.test(text)
    || /^\[\d+\]/.test(text)
    || /^(致\s*谢|谢\s*辞)$/.test(text)
    || /^摘\s*要[:：]?/.test(text)
    || /^关键词[:：]/.test(text)
    || /^(ABSTRACT|KEY WORDS)[:：]/.test(text);
}

function isQuotationOrInterviewParagraph(p) {
  const text = p.text.trim();
  if (/^(访谈|访谈节选|访谈内容|材料|案例|例证|引文|文献摘录)[一二三四五六七八九十\d-]*[：:]/.test(text)) return true;
  if (/^(问|答)[：:]/.test(text)) return true;
  if (/^(家长|教师|学生|受访者|访谈对象|被访者)\s*[A-ZＡ-Ｚ]?（[^）]+）：/.test(text)) return true;
  if (/^[“"].+[”"]$/.test(text) && text.length > 30) return true;
  if (/^\s{2,}/.test(p.text) && /[“”"：:]/.test(text) && text.length > 30) return true;
  return false;
}

function isTocParagraph(p) {
  return /^TOC/i.test(p.styleId || "");
}

function isLikelyTocEntry(p) {
  const text = p.text.trim();
  return isTocParagraph(p)
    || /^\d+(?:[.．]\d+){0,3}\s*\S+[\s.．·…-]*\d+$/.test(text)
    || /^(引言|结语|参考文献)[\s.．·…-]*\d+$/.test(text);
}

function isHeadingParagraph(p) {
  const text = p.text.trim();
  if (isLikelyTocEntry(p)) return false;
  if (/^引言$|^结语$/.test(text)) return true;
  if (text.length >= 90) return false;
  if (/^\d+(?:\.\d+)?\s*[%％]/.test(text)) return false;
  if (/^\d+\s*[.．]\s*\d+\s*[.．]\s*\d+(?:\s*[.．]\s*\d+)*\s*(?![%％])\S+/.test(text)) return true;
  if (/^\d+\s*[.．]\s*\d+\s*(?![%％])\S+/.test(text)) return true;
  if (/^\d+\s*[.．]\s*(?!\d)[\u4e00-\u9fa5A-Za-z《]/.test(text)) return true;
  if (/^\d+\s*(?![.．\d%％])[\u4e00-\u9fa5A-Za-z《]/.test(text)) return true;
  return false;
}

function headingNumberInfo(text) {
  const trimmed = text.trim();
  const match = trimmed.match(/^(\d+(?:\s*[.．]\s*\d+)*)(\s*[.．])?/);
  if (!match) return { level: /^引言$|^结语$/.test(trimmed) ? 1 : 0, hasTrailingDot: false, number: "", trailingDot: "" };
  const normalized = match[1].replace(/\s+/g, "");
  const level = normalized.split(/[.．]/).filter(Boolean).length;
  return { level, hasTrailingDot: level === 1 && Boolean(match[2]), number: normalized, trailingDot: (match[2] || "").trim() };
}

function isTaskHeadingParagraph(p) {
  const text = p.text.trim();
  return /^([一二三四五六七八九十]+、)?毕业设计（论文）/.test(text)
    || /^主要参考文献$/.test(text)
    || /^指导教师/.test(text)
    || /^教研室/.test(text)
    || /^学院/.test(text)
    || /^注[:：]/.test(text);
}

function isProposalHeadingParagraph(p) {
  const text = p.text.trim();
  return /^[一二三四五六七八九十]+、/.test(text)
    || /^指导教师意见$/.test(text)
    || /^设计（论文）题目来源/.test(text)
    || /^设计（论文）题目类型/.test(text);
}

function headingLevel(text) {
  const info = headingNumberInfo(text);
  return Math.min(3, Math.max(1, info.level || 1));
}

function firstTextRun(p) {
  return (p.runs || []).find((run) => run.text && run.text.trim());
}

function fontMatches(font, regex) {
  if (!font) return false;
  return regex.test(font);
}

function alignMatches(value, expected) {
  if (expected === "left") return !value || value === "left" || value === "start";
  if (expected === "center") return value === "center";
  return value === expected;
}

function addIssue(issues, paragraph, title, current, expected, suggestion, severity = "error") {
  issues.push({
    id: issues.length + 1,
    paragraphIndex: paragraph?.index ?? -1,
    paragraphText: paragraph?.text || "",
    source: paragraph?.source || "body",
    partName: paragraph?.partName || "",
    title,
    current,
    expected,
    suggestion,
    severity
  });
}

function addGlobalReview(issues, title, current, expected) {
  issues.push({
    id: issues.length + 1,
    paragraphIndex: -1,
    paragraphText: "",
    title,
    current,
    expected,
    suggestion: "此项涉及模板固定内容、页眉页脚或人工判断，请在 Word 中按模板逐项核对。",
    severity: "review"
  });
}

function calculateScore(issues, paragraphCount) {
  const errors = issues.filter((issue) => issue.severity === "error").length;
  const reviews = issues.filter((issue) => issue.severity === "review").length;
  return Math.max(0, Math.round(100 - errors * 8 - reviews * 3 - Math.min(10, paragraphCount / 80)));
}

function renderResult(result) {
  els.emptyState.classList.add("hidden");
  els.summaryGrid.classList.remove("hidden");
  els.fileName.textContent = result.fileName;
  els.detectedType.textContent = TYPE_LABELS[result.type];
  els.paragraphCount.textContent = String(result.model.paragraphs.length);
  els.issueCount.textContent = String(result.issues.length);
  els.scoreValue.textContent = String(result.score);
  els.scoreHelp.textContent = result.issues.length ? "存在需修改或复核项" : "未发现明显问题";
  renderRuleSummary(result.type);
  renderStandard(result.type, result.model.comments);
  renderIssues(result.issues);
  renderPreview(result.model, result.issues);
}

function renderIssues(issues) {
  if (!issues.length) {
    els.issueList.innerHTML = `<div class="issue-card pass"><div class="issue-head"><strong>未发现明显格式错误</strong><span class="badge review">完成</span></div><p>仍建议人工复核页眉页脚、签名图片和表格分页。</p></div>`;
    return;
  }
  els.issueList.innerHTML = issues.map((issue) => `
    <article class="issue-card ${issue.severity === "review" ? "review" : ""}">
      <div class="issue-head">
        <strong>${issue.id}. ${escapeHtml(issue.title)}</strong>
        <span class="badge ${issue.severity === "review" ? "review" : ""}">${issue.severity === "review" ? "复核" : "错误"}</span>
      </div>
      ${issue.paragraphIndex >= 0 ? `<p><code>${escapeHtml(locationLabel(issue))}</code> ${escapeHtml(shorten(issue.paragraphText, 120))}</p>` : ""}
      <p><strong>当前情况：</strong>${escapeHtml(issue.current)}</p>
      <p><strong>规范要求：</strong>${escapeHtml(issue.expected)}</p>
      <p><strong>修改建议：</strong>${escapeHtml(issue.suggestion)}</p>
    </article>
  `).join("");
}

function locationLabel(issue) {
  if (issue.source === "header") return `页眉 ${issue.partName || ""} 第 ${issue.paragraphIndex + 1} 段`;
  if (issue.source === "footer") return `页脚 ${issue.partName || ""} 第 ${issue.paragraphIndex + 1} 段`;
  return `正文第 ${issue.paragraphIndex + 1} 段`;
}

function renderPreview(model, issues) {
  const grouped = new Map();
  issues.forEach((issue) => {
    if (issue.paragraphIndex < 0) return;
    const list = grouped.get(issue.paragraphIndex) || [];
    list.push(issue);
    grouped.set(issue.paragraphIndex, list);
  });
  els.documentPreview.innerHTML = model.paragraphs.map((p) => {
    const list = grouped.get(p.index) || [];
    const severity = list.some((item) => item.severity === "error") ? "error" : list.length ? "review" : "";
    const labels = list.map((item) => item.title).join("；");
    return `<p class="doc-paragraph ${severity}">${escapeHtml(p.text)}${labels ? `<span class="doc-meta">问题：${escapeHtml(labels)}</span>` : ""}</p>`;
  }).join("");
}

function renderRuleSummary(type) {
  const rules = COMMENT_RULES[type] || COMMENT_RULES.thesis;
  els.ruleSummary.innerHTML = rules.slice(0, 8).map((rule) => `<li>${escapeHtml(rule)}</li>`).join("");
}

function renderStandard(type, detectedComments = []) {
  const samples = STANDARD_SAMPLES[type] || STANDARD_SAMPLES.thesis;
  els.standardIntro.textContent = `${TYPE_LABELS[type]}的模板批注已转化为以下规范样式示例。`;
  els.standardSamples.innerHTML = samples.map((sample) => `
    <div class="sample">
      <div class="sample-label">${escapeHtml(sample.label)} · ${escapeHtml(sample.css)}</div>
      <div style="${escapeHtml(sample.css)}">${escapeHtml(sample.text)}</div>
    </div>
  `).join("");
  const detected = detectedComments.length ? `
    <div class="comment-rule">
      <strong>上传文件中的批注规则</strong>
      ${detectedComments.map((rule) => `<div>${escapeHtml(rule)}</div>`).join("")}
    </div>
  ` : "";
  els.commentRules.innerHTML = detected + Object.entries(COMMENT_RULES).map(([key, rules]) => `
    <div class="comment-rule">
      <strong>${TYPE_LABELS[key]}</strong>
      ${rules.map((rule) => `<div>${escapeHtml(rule)}</div>`).join("")}
    </div>
  `).join("");
}

function buildReportHtml(result) {
  const issuesHtml = result.issues.map((issue) => `
    <li>
      <strong>${escapeHtml(issue.title)}</strong><br>
      位置：${issue.paragraphIndex >= 0 ? escapeHtml(locationLabel(issue)) : "全局复核"}<br>
      当前：${escapeHtml(issue.current)}<br>
      要求：${escapeHtml(issue.expected)}<br>
      建议：${escapeHtml(issue.suggestion)}
    </li>
  `).join("");
  const previewHtml = result.model.paragraphs.map((p) => {
    const list = result.issues.filter((issue) => issue.paragraphIndex === p.index);
    const cls = list.length ? "mark" : "";
    return `<p class="${cls}">${escapeHtml(p.text)}${list.length ? `<br><em>${escapeHtml(list.map((x) => x.title).join("；"))}</em>` : ""}</p>`;
  }).join("");
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>格式校对报告</title><style>body{font-family:Microsoft YaHei,Arial,sans-serif;margin:32px;color:#18202f}li{margin:0 0 14px;line-height:1.7}.mark{background:#fff1f1;border-left:4px solid #c93434;padding:8px 12px}p{line-height:1.7}</style><h1>${escapeHtml(result.fileName)} 格式校对报告</h1><p>识别类型：${TYPE_LABELS[result.type]}；得分：${result.score}；问题数：${result.issues.length}</p><h2>问题清单</h2><ol>${issuesHtml}</ol><h2>原文定位</h2>${previewHtml}</html>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function shorten(value, length) {
  return value.length > length ? `${value.slice(0, length)}...` : value;
}
