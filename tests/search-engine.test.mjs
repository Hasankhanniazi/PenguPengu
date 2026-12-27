import test from "node:test";
import assert from "node:assert/strict";
import { normalizeText, tokenize, searchDocuments, createSnippet } from "../search-engine.mjs";
const docs=[
{title:"One Piece - Official Anime",url:"https://anime.example/one-piece",source:"Anime Example",description:"Follow the adventures of Luffy and his pirate crew.",keywords:["One Piece","anime"],content:"A long-running adventure series.",safe:true},
{title:"Anime news and reviews",url:"https://anime.example/news",source:"Anime Example",description:"Latest anime reviews and updates.",keywords:["reviews"],content:"News from the anime world.",safe:true},
{title:"Unsafe result",url:"https://bad.example/page",description:"One Piece",keywords:["One Piece"],content:"",safe:false},
{title:"Malformed URL",url:"javascript:alert(1)",description:"One Piece",keywords:["One Piece"],content:"",safe:true}
];
test("normalizes case, punctuation, and accents",()=>assert.equal(normalizeText("Pokémon: ONE-PIECE!"),"pokemon one piece"));
test("removes common stop words and duplicate terms",()=>assert.deepEqual(tokenize("the One Piece and one piece"),["one","piece"]));
test("ranks title matches above weaker content matches",()=>assert.equal(searchDocuments(docs,"One Piece")[0].title,"One Piece - Official Anime"));
test("excludes unsafe documents and invalid URLs",()=>{const r=searchDocuments(docs,"One Piece");assert.equal(r.some(x=>x.title==="Unsafe result"),false);assert.equal(r.some(x=>x.title==="Malformed URL"),false);});
test("returns no matches for unrelated queries",()=>assert.deepEqual(searchDocuments(docs,"space robots"),[]));
test("creates a useful snippet",()=>assert.match(createSnippet(docs[0],"Luffy"),/Luffy/));
