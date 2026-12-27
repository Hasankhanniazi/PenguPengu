import { searchDocuments } from "./search-engine.mjs";
const $ = id => document.getElementById(id);
const input=$("q"), clear=$("clear"), results=$("results");
const resultsHeading=$("results-heading"), resultsStatus=$("results-status"), resultsList=$("results-list");
const menuToggle=$("menu-toggle"), menuPanel=$("menu-panel"), themeSelect=$("theme-select");
const pageTitle="PenguPengu - Web Search";
let searchIndex=[], indexState="loading";
function closeMenu(){menuPanel.hidden=true;menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open menu");}
menuToggle.addEventListener("click",()=>{const opening=menuPanel.hidden;menuPanel.hidden=!opening;menuToggle.setAttribute("aria-expanded",String(opening));menuToggle.setAttribute("aria-label",opening?"Close menu":"Open menu");});
document.addEventListener("click",event=>{if(!menuPanel.hidden&&!event.target.closest(".site-nav"))closeMenu();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
function applyTheme(theme){document.documentElement.dataset.theme=theme==="dark"?"dark":"light";themeSelect.value=theme;try{localStorage.setItem("pengupengu-theme",theme);}catch{}}
let savedTheme="system";try{savedTheme=localStorage.getItem("pengupengu-theme")||"system";}catch{}
if(!["light","dark","system"].includes(savedTheme))savedTheme="system";
applyTheme(savedTheme);themeSelect.addEventListener("change",()=>applyTheme(themeSelect.value));
function renderResults(query){
 results.hidden=!query;resultsHeading.textContent=query?\`Results for “\${query}”\`:"";resultsList.replaceChildren();clear.hidden=!query;document.title=pageTitle;if(!query)return;
 if(indexState==="loading"){resultsStatus.textContent="Loading PenguPengu's search index…";return;}
 if(indexState==="error"){resultsStatus.textContent="We couldn't load the search index. Please try again later.";return;}
 if(searchIndex.length===0){resultsStatus.textContent="Our search index is ready to be filled. We're preparing the first approved collection.";return;}
 const matches=searchDocuments(searchIndex,query,20);
 if(!matches.length){resultsStatus.textContent="No matching pages were found in our current index. Try different words.";return;}
 resultsStatus.textContent=\`\${matches.length} result\${matches.length===1?"":"s"} from PenguPengu's current index.\`;
 for(const match of matches){
  const item=document.createElement("li");item.className="search-result";
  const title=document.createElement("a");title.className="result-title";title.href=match.url;title.target="_blank";title.rel="noopener noreferrer";title.textContent=match.title;
  const source=document.createElement("p");source.className="result-source";source.textContent=match.source||new URL(match.url).hostname;
  const snippet=document.createElement("p");snippet.className="result-snippet";snippet.textContent=match.snippet;
  item.append(title,source,snippet);resultsList.append(item);
 }
}
async function loadSearchIndex(){
 try{const response=await fetch("./search-index.json",{cache:"no-cache"});if(!response.ok)throw new Error(\`Index request failed: \${response.status}\`);const data=await response.json();if(data.schemaVersion!==1||!Array.isArray(data.documents))throw new Error("Unsupported search index format");searchIndex=data.documents;indexState="ready";}
 catch(error){console.error("PenguPengu search index:",error);indexState="error";}
 if(input.value.trim())renderResults(input.value.trim());
}
function show(query){input.value=query;renderResults(query);}
function fromAddress(){let query="";if(location.hash.startsWith("#q=")){try{query=decodeURIComponent(location.hash.slice(3));}catch{}}show(query);}
$("search").addEventListener("submit",event=>{event.preventDefault();const query=input.value.trim().slice(0,200);if(!query)return input.focus();show(query);try{history.replaceState(null,"",location.pathname+location.search+"#q="+encodeURIComponent(query));}catch{}});
input.addEventListener("input",()=>{clear.hidden=!input.value;});
function reset(){input.value="";clear.hidden=true;try{history.replaceState(null,"",location.pathname+location.search);}catch{}show("");input.focus();}
clear.addEventListener("click",reset);input.addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault();reset();}});
$("back").addEventListener("click",event=>{event.preventDefault();try{history.replaceState(null,"",location.pathname+location.search);}catch{}show("");});
document.querySelectorAll("[data-open]").forEach(button=>button.addEventListener("click",()=>{closeMenu();$(button.dataset.open).showModal();}));
fromAddress();loadSearchIndex();
