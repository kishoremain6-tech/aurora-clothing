const menuBtn=document.querySelector(".menu");
const nav=document.querySelector(".nav nav");
menuBtn?.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  nav.style.display=open?"flex":"";
  if(open){nav.style.position="absolute";nav.style.top="66px";nav.style.left="0";nav.style.right="0";nav.style.padding="20px";nav.style.background="var(--bg)";nav.style.flexDirection="column";nav.style.gap="16px";nav.style.borderBottom="1px solid var(--line)"}
});
