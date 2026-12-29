/* Dependency-free smoke tests of public page script and its actual entry point. */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const root = path.resolve(__dirname, "..");
const js = fs.readFileSync(path.join(root, "app.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "identity.css"), "utf8");
const publicContactEmail = "alqhoom.dev@gmail.com";
class ClassList {
  constructor(...names) { this.names = new Set(names); }
  contains(name) { return this.names.has(name); }
  add(name) { this.names.add(name); }
  remove(name) { this.names.delete(name); }
  toggle(name, force = !this.contains(name)) { force ? this.add(name) : this.remove(name); return force; }
}
const textEscape = (str) => String(str).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
class Element {
  constructor() { this.attrs = {}; this.classList = new ClassList(); this.handlers = {}; this.children = []; this.style = {}; this.dataset = {}; }
  set textContent(v) { this.text = String(v ?? ""); this.markup = undefined; }
  get textContent() { return this.text ?? ""; }
  set innerHTML(v) { this.markup = v; this.children = []; }
  get innerHTML() { return this.markup ?? textEscape(this.textContent); }
  appendChild(el) { this.children.push(el); }
  addEventListener(kind, fn) { this.handlers[kind] = fn; }
  setAttribute(k,v) { this.attrs[k] = String(v); }
  click() { this.handlers.click(); }
}
function boot(saved = {}) {
  const page = new Map();
  const storage = new Map(Object.entries(saved));
  const make = (selector) => {
    const el = new Element();
    page.set(selector, [...(page.get(selector) ?? []), el]);
    return el;
  };
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) make("#" + m[1]);
  for (const key of ["data-field","data-stat"]) {
    for (const m of html.matchAll(new RegExp(key + '="([^"]+)"', "g"))) make(`[${key}="${m[1]}"]`);
  }
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) make("[data-i18n]").dataset.i18n = m[1];
  make(".brand-mark");
  const doc = {
    documentElement: new Element(),
    body: new Element(),
    querySelector: (selector) => page.get(selector)?.[0] || null,
    querySelectorAll: (selector) => page.get(selector) || [],
    createElement: () => new Element(),
  };
  doc.documentElement.classList.add("light");
  const context = vm.createContext({
    document: doc,
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, val) => storage.set(key, String(val)),
    },
    window: { innerWidth: 1440, innerHeight: 1000 },
    IntersectionObserver: class { observe() {} },
    structuredClone, console,
  });
  vm.runInContext(js, context, { filename: "app.js" });
  return { context,doc,storage,page,$:doc.querySelector };
}
test("fresh state renders all 9 documented cards, 11 certificates, and direct source links", () => {
  const {context,doc,$}=boot();
  assert.equal(doc.documentElement.lang, "en");
  assert.equal(doc.documentElement.dir, "ltr");
  assert.ok($("#portrait").classList.contains("portrait-legacy-crop"));
  assert.equal(doc.documentElement.classList.contains("light"), true);
  assert.equal($("#projectGrid").children.length, 9);
  assert.equal(vm.runInContext("state.metrics.projects",context),9);
  assert.equal(vm.runInContext("state.metrics.certificates",context),11);
  const groups = $("#skillsGrid").children;
  assert.equal(groups.length, 4);
  assert.equal(groups.reduce((total,group) => total + group.children[1].children.length,0), Number($('[data-stat="technologies"]').textContent));
  assert.match($("#projectGrid").children[0].innerHTML, /Tailoring-Management-System_MTS/);
  assert.match($("#projectGrid").children[0].innerHTML, /contributed to a collaborative/);
  assert.match($("#projectGrid").children[1].innerHTML, /assets\/tager-system-reference\.pdf/);
  assert.equal(($("#projectGrid").children[1].innerHTML.match(/tajer-screen-\d+\.jpg/g) ?? []).length,20);
  assert.match($("#projectGrid").children[2].innerHTML, /public source not linked/);
  const markup = $("#projectGrid").children.map(x=>x.innerHTML).join("\n");
  for (const repo of ["SEJL","Bank-Management-System-CPP","ATM-System-CPP","My_note.-","rwad-logo-studio","my-portfolio"]) assert.ok(markup.includes("github.com/Mohammedalqhoom/"+repo),repo);
  assert.equal(doc.querySelectorAll('[data-field="githubLink"]').length,2);
  assert.equal(doc.querySelectorAll('[data-field="linkedinLink"]').length,2);
  for (const link of doc.querySelectorAll('[data-field="linkedinLink"]')) assert.equal(link.href,"https://www.linkedin.com/in/mohammad-al-qhoom-4406a5394/");
  for (const link of doc.querySelectorAll('[data-field="githubLink"]')) assert.equal(link.href,"https://github.com/Mohammedalqhoom");
  assert.equal($('[data-field="emailLink"]').href,`mailto:${publicContactEmail}`);
  assert.equal($('[data-field="cvLink"]').href,`mailto:${publicContactEmail}?subject=CV%20request`);
  assert.match($('[data-field="headline"]').textContent,/business systems/);
  assert.ok(!markup.includes('Ready to review on GitHub'));
});
test("language switch fully rerenders projects, updates RTL, and persists choice", () => {
  let p=boot();
  p.$("#langToggle").click();
  assert.equal(p.doc.documentElement.lang,"ar");
  assert.equal(p.doc.documentElement.dir,"rtl");
  assert.match(p.$("#projectGrid").children[0].innerHTML,/نظام إدارة محلات الخياطة/);
  assert.match(p.$("#projectGrid").children[1].innerHTML,/شاهد واجهات التطبيق/);
  assert.equal(p.$("#projectGrid").children.length,9);
  p=boot(Object.fromEntries(p.storage));
  assert.equal(p.doc.documentElement.lang,"ar");
  assert.equal(p.$("#projectGrid").children.length,9);
  p.$("#langToggle").click();
  assert.equal(p.doc.documentElement.lang,"en");
});
test("light default, dark control and persisted dark theme", () => {
  let p=boot();
  assert.equal(p.$("#themeToggle").attrs["aria-pressed"],"false");
  p.$("#themeToggle").click();
  assert.equal(p.doc.documentElement.classList.contains("light"),false);
  assert.equal(p.$("#themeToggle").attrs["aria-pressed"],"true");
  p=boot(Object.fromEntries(p.storage));
  assert.equal(p.doc.documentElement.classList.contains("light"),false);
  p.$("#themeToggle").click();
  assert.equal(p.doc.documentElement.classList.contains("light"),true);
});
test("prior storage removes generic placeholders, keeps custom projects, fixes counts without duplication", () => {
  const existing = {identity:{name:{ar:"محمد القحوم",en:"Mohammed Alqahom"}},metrics:{projects:40,technologies:60},links:{email:"previous@example.invalid"},projects:[
    {title:{ar:"test",en:"Flutter Task and Productivity App"},category:"Flutter"},
    {id:"rowad-collect-web-billing-system",title:{en:"Rowad"},github:"https://github.com/Mohammedalqhoom"},
    {title:{en:"Tailoring Management System (MTS)"},github:"https://github.com/MOGAHEDMOHAMMED/Tailoring-Management-System_MTS.git"},
    {id:"custom-project",title:{en:"Custom retained project"},category:"Web",description:{en:"Project details"},github:"#",demo:"#"},
  ]};
  const p=boot({"mohammed-alqahom-portfolio-v3":JSON.stringify(existing)});
  assert.equal(p.$("#projectGrid").children.length,10);
  assert.equal(p.$('[data-stat="projects"]').textContent,"10");
  assert.equal(p.$('[data-field="emailLink"]').href,`mailto:${publicContactEmail}`);
  assert.equal(p.$('[data-field="cvLink"]').href,`mailto:${publicContactEmail}?subject=CV%20request`);
  assert.match(p.$("#projectGrid").children[9].innerHTML,/Custom retained project/);
  assert.equal(p.$("#projectGrid").children.filter(x=>x.id==="project-rowad-collect-web-billing-system").length,1);
  assert.equal(p.$('[data-field="name"]').textContent,"Mohammad Al-Qhoom");
});
test("all local assets referenced by HTML and JavaScript exist; 11 certificate links retained", () => {
  const assets = new Set([...html.matchAll(/assets\/[\w.-]+/g),...js.matchAll(/assets\/[\w.-]+/g)].map(m=>m[0]));
  for(const asset of assets) assert.ok(fs.existsSync(path.join(root,asset)),asset);
  assert.equal(new Set([...html.matchAll(/href="(assets\/certificate-[\w.-]+)"/g)].map(m=>m[1])).size,11);
  assert.ok(html.indexOf('id="work"')<html.indexOf('id="fit"'));
  assert.ok(html.includes('href="identity.css"'));
  assert.ok(html.includes('Introduction to Programming Using C++ – Level 2'));
  assert.ok(js.includes('Introduction to Programming Using C++ – Level 2'));
  const publicEmails = new Set((html + "\n" + js).match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []);
  assert.deepEqual([...publicEmails], [publicContactEmail]);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size);
});
test("supplied palette and layout tokens, responsive rules and reduced motion are implemented", () => {
  for (const token of ["#ffffff","#080808","#1366e2","#d8d8d8","#5a5a5a","#f0f0f0","--radius: 8px","--radius-control: 4px","--section-gap: 80px","--layout-width: 1200px","@media (max-width: 640px)","prefers-reduced-motion"]) assert.ok(css.includes(token),token);
  // Contrast uses WCAG relative luminance, verify key text pairings.
  const lum=(hex)=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
  const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
  for(const [a,b] of [["#080808","#ffffff"],["#5a5a5a","#ffffff"],["#1366e2","#ffffff"],["#bdbdbd","#171717"],["#6ca7ff","#171717"]]) assert.ok(ratio(a,b)>=4.5,`${a} on ${b}`);
});
