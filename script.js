import { searchDocuments, searchWebsiteDirectory } from "./search-engine.mjs";
const $ = id => document.getElementById(id);
const input=$("q"), clear=$("clear"), resultsList=$("results-list"), resultsStatus=$("results-status");
const menuToggle=$("menu-toggle"), menuPanel=$("menu-panel"), themeSelect=$("theme-select");
const isResultsPage=Boolean(resultsList);
let searchIndex=[], websiteDirectory=[], indexState="loading";
function closeMenu(){if(!menuPanel||!menuToggle)return;menuPanel.hidden=true;menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open menu");}
if(menuToggle&&menuPanel){
 menuToggle.addEventListener("click",()=>{const opening=menuPanel.hidden;menuPanel.hidden=!opening;menuToggle.setAttribute("aria-expanded",String(opening));menuToggle.setAttribute("aria-label",opening?"Close menu":"Open menu");});
 document.addEventListener("click",event=>{if(!menuPanel.hidden&&!event.target.closest(".site-nav,.results-nav"))closeMenu();});
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
}
function applyTheme(theme){const actual=theme==="dark"?"dark":"light";document.documentElement.dataset.theme=actual;if(themeSelect)themeSelect.value=theme;try{localStorage.setItem("pengupengu-theme",theme);}catch{}}
let savedTheme="system";try{savedTheme=localStorage.getItem("pengupengu-theme")||"system";}catch{}
if(!["light","dark","system"].includes(savedTheme))savedTheme="system";
applyTheme(savedTheme);if(themeSelect)themeSelect.addEventListener("change",()=>applyTheme(themeSelect.value));
function faviconFor(url){
 const origin=new URL(url).origin;
 return origin+"/favicon.ico";
}
function renderResults(query){
 if(!isResultsPage)return;
 resultsList.replaceChildren();
 if(indexState==="loading"){resultsStatus.textContent="Loading PenguPengu's search index…";return;}
 if(indexState==="error"){resultsStatus.textContent="We couldn't load the search index. Please try again later.";return;}
 if(!query){resultsStatus.textContent="Enter a search to explore PenguPengu.";return;}
 if(searchIndex.length===0&&websiteDirectory.length===0){resultsStatus.textContent="Our search index is ready to be filled. We're preparing the first approved collection.";return;}
 const pageMatches=searchDocuments(searchIndex,query,20);
 const homepageMatches=searchWebsiteDirectory(websiteDirectory,query,10);
 const seen=new Set();
 const matches=[...homepageMatches,...pageMatches].filter(match=>{const parsed=new URL(match.url);const key=parsed.origin+parsed.pathname; if(seen.has(key))return false;seen.add(key);return true;}).slice(0,20);
 if(!matches.length){resultsStatus.textContent="No matching pages were found in our current index. Try different words.";return;}
resultsStatus.textContent="";
 for(const match of matches){
  const item=document.createElement("li");item.className="search-result";
  const identity=document.createElement("div");identity.className="result-identity";
  const icon=document.createElement("span");icon.className="result-favicon";icon.setAttribute("aria-hidden","true");
  const image=document.createElement("img");image.alt="";image.loading="lazy";image.referrerPolicy="no-referrer";image.src=faviconFor(match.url);
  image.addEventListener("error",()=>{image.remove();icon.textContent=new URL(match.url).hostname.slice(0,1).toUpperCase();},{once:true});
  identity.append(icon);icon.append(image);
  const site=document.createElement("div");site.className="result-site";
  const name=document.createElement("span");name.className="result-source";name.textContent=match.source||new URL(match.url).hostname;
  const address=document.createElement("span");address.className="result-url";address.textContent=new URL(match.url).hostname+" › "+new URL(match.url).pathname.replace(/\/$/,"");
  site.append(name,address);identity.append(site);
  const title=document.createElement("a");title.className="result-title";title.href=match.url;title.target="_self";title.textContent=match.title;
  const snippet=document.createElement("p");snippet.className="result-snippet";snippet.textContent=match.snippet;
  if(match.resultType==="homepage"){const label=document.createElement("span");label.className="homepage-result-label";label.textContent="Website homepage";item.append(identity,title,label,snippet);}
  else item.append(identity,title,snippet);
  resultsList.append(item);
 }
}
async function loadSearchIndex(){
 try{
  const [indexResponse,directoryResponse]=await Promise.all([fetch("./search-index.json",{cache:"no-cache"}),fetch("./website-directory.json",{cache:"no-cache"})]);
  if(!indexResponse.ok)throw new Error("Index request failed: "+indexResponse.status);
  const data=await indexResponse.json();
  if(data.schemaVersion!==1||!Array.isArray(data.documents))throw new Error("Unsupported search index format");
  searchIndex=data.documents;
  if(directoryResponse.ok){const directory=await directoryResponse.json();if(directory.schemaVersion===1&&Array.isArray(directory.entries))websiteDirectory=directory.entries;}
  indexState="ready";
 } catch(error){console.error("PenguPengu search data:",error);indexState="error";}
 if(isResultsPage)renderResults(new URLSearchParams(location.search).get("q")?.trim().slice(0,200)||"");
}
if(input&&clear){
 const query=new URLSearchParams(location.search).get("q")||"";
 if(isResultsPage)input.value=query;
 clear.hidden=!input.value;
 input.addEventListener("input",()=>{clear.hidden=!input.value;});
 clear.addEventListener("click",()=>{input.value="";clear.hidden=true;input.focus();});
 if(isResultsPage){$("search").addEventListener("submit",event=>{event.preventDefault();const value=input.value.trim().slice(0,200);if(value)location.href="results.html?rev=mobile-logo-3&q="+encodeURIComponent(value);});}
}
document.querySelectorAll("[data-open]").forEach(button=>button.addEventListener("click",()=>{closeMenu();$(button.dataset.open)?.showModal();}));
loadSearchIndex();
