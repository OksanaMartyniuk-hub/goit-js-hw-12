import{a as v,S as w,i as a}from"./assets/vendor-BAQQTdrx.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function e(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(t){if(t.ep)return;t.ep=!0;const s=e(t);fetch(t.href,s)}})();async function f(r,o){const i=`https://pixabay.com/api/?key=55675978-69d37b2f380cb0d6ffe952c17&q=${r}&image_type=photo&orientation=horizontal&safesearch=true&page=${o}&per_page=15`;return(await v.get(i)).data}const m=document.querySelector(".gallery"),h=document.querySelector(".loader"),y=document.querySelector(".load-more");let S=new w(".gallery a",{captionsData:"alt",captionDelay:250});function g(r){const o=r.map(e=>`
    <li class="gallery-item">
      <a class="gallery-link" href="${e.largeImageURL}">
        <img class="gallery-image" src="${e.webformatURL}" alt="${e.tags}" />
      </a>
      <div class="info">
        <div class="info-item">
          <b>Likes</b>
          <span>${e.likes}</span>
        </div>
        <div class="info-item">
          <b>Views</b>
          <span>${e.views}</span>
        </div>
        <div class="info-item">
          <b>Comments</b>
          <span>${e.comments}</span>
        </div>
        <div class="info-item">
          <b>Downloads</b>
          <span>${e.downloads}</span>
        </div>
      </div>
    </li>`).join("");m.insertAdjacentHTML("beforeend",o),S.refresh()}function q(){m.innerHTML=""}function p(){h.classList.remove("is-hidden")}function c(){h.classList.add("is-hidden")}function P(){y.classList.remove("is-hidden")}function u(){y.classList.add("is-hidden")}const $=document.querySelector(".form"),M=document.querySelector(".load-more");let d="",n=1,L=0;$.addEventListener("submit",B);M.addEventListener("click",x);async function B(r){r.preventDefault();const o=r.currentTarget.elements["search-text"].value.trim();if(!o){a.warning({message:"Please enter a search query!"});return}d=o,n=1,q(),u(),p();try{const e=await f(d,n);if(L=e.totalHits,c(),e.hits.length===0){a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}g(e.hits),b()}catch{c(),a.error({message:"Something went wrong. Please try again later."})}finally{r.target.reset()}}async function x(){n+=1,u(),p();try{const r=await f(d,n);c(),g(r.hits);const o=document.querySelector(".gallery-item");if(o){const e=o.getBoundingClientRect().height;window.scrollBy({top:e*2,behavior:"smooth"})}b()}catch{c(),a.error({message:"Failed to load more images!"})}}function b(){const r=Math.ceil(L/15);n>=r?(u(),a.info({message:"We're sorry, but you've reached the end of search results."})):P()}
//# sourceMappingURL=index.js.map
