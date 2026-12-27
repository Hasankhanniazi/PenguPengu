import test from "node:test";
import assert from "node:assert/strict";
import { normalizeText, tokenize, searchDocuments, searchWebsiteDirectory, searchAll, createSnippet } from "../search-engine.mjs";
const docs=[
{title:"One Piece - Official Anime",url:"https://anime.example/one-piece",source:"Anime Example",description:"Follow the adventures of Luffy and his pirate crew.",keywords:["One Piece","anime"],content:"A long-running adventure series.",safe:true},
{title:"Anime news and reviews",url:"https://anime.example/news",source:"Anime Example",description:"Latest anime reviews and updates.",keywords:["reviews"],content:"News from the anime world.",safe:true},
{title:"LOOX Media Grab | Free Public Video & Image Downloaders",url:"https://looxmediagrab.com/",source:"Loox Media Grab",description:"Find downloaders for Instagram Reels, Facebook, TikTok, Pinterest, X, Likee, YouTube and RuTube. Browse platform guides and media search tools with LOOX Media Grab.",keywords:[],safe:true},
{title:"Unsafe result",url:"https://bad.example/page",description:"One Piece",keywords:["One Piece"],content:"",safe:false},
{title:"Malformed URL",url:"javascript:alert(1)",description:"One Piece",keywords:["One Piece"],content:"",safe:true}
];
test("normalizes case, punctuation, and accents",()=>assert.equal(normalizeText("Pokémon: ONE-PIECE!"),"pokemon one piece"));
test("removes common stop words and duplicate terms",()=>assert.deepEqual(tokenize("the One Piece and one piece"),["one","piece"]));
test("ranks title matches above weaker content matches",()=>assert.equal(searchDocuments(docs,"One Piece")[0].title,"One Piece - Official Anime"));
test("excludes unsafe documents and invalid URLs",()=>{const r=searchDocuments(docs,"One Piece");assert.equal(r.some(x=>x.title==="Unsafe result"),false);assert.equal(r.some(x=>x.title==="Malformed URL"),false);});
test("returns no matches for unrelated queries",()=>assert.deepEqual(searchDocuments(docs,"space robots"),[]));
test("creates a useful snippet",()=>assert.match(createSnippet(docs[0],"Luffy"),/Luffy/));
const websites=[{name:"Wikipedia",url:"https://www.wikipedia.org/",aliases:["wiki"],description:"Wikipedia is a free online encyclopedia created and edited by volunteers."},{name:"Google",url:"https://www.google.com/",aliases:["google search"],description:"Google Search helps you find information, websites, images and answers across the web."},{name:"CBR",url:"https://www.cbr.com/",aliases:["comic book resources"],description:"CBR publishes entertainment news, features and reviews covering comics, movies, television and gaming."},{name:"Loox Media Grab",url:"https://looxmediagrab.com/",aliases:["loox"],description:"Loox Media Grab homepage."}];
test("finds website homepages by name",()=>assert.equal(searchWebsiteDirectory(websites,"Wikipedia")[0].url,"https://www.wikipedia.org/"));
test("finds website homepages by alias",()=>assert.equal(searchWebsiteDirectory(websites,"wiki")[0].title,"Wikipedia"));
test("marks directory matches as homepage results",()=>assert.equal(searchWebsiteDirectory(websites,"CBR")[0].resultType,"homepage"));
test("returns no homepage matches for unrelated queries",()=>assert.deepEqual(searchWebsiteDirectory(websites,"space robots"),[]));
test("merges homepage and indexed page into one rich Loox result",()=>{const r=searchAll(docs,websites,"Loox");assert.equal(r.length,1);assert.equal(r[0].resultType,"homepage");assert.match(r[0].snippet,/Instagram Reels/);assert.match(r[0].title,/Free Public Video/);});
test("keeps informative descriptions for directory-only homepages",()=>{const r=searchAll([],websites,"Wikipedia");assert.match(r[0].snippet,/free online encyclopedia/);});
test("homepage directory and page index behave as one result list",()=>{const r=searchAll(docs,websites,"Instagram downloader");assert.equal(r.length,1);assert.match(r[0].snippet,/Instagram Reels/);});
