const $=s=>document.querySelector(s)
const flip=$('#flip'),scene=$('.scene'),work=$('#work')
const cards=[...document.querySelectorAll('article')]
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
$('.ticker div').textContent=('✳　Agent Notch　　✳　VedPatrika　　✳　Hivelane　　✳　Grounded or Not　　').repeat(6)
flip.onclick=()=>flip.setAttribute('aria-pressed',flip.getAttribute('aria-pressed')!=='true')
flip.onpointermove=e=>{if(!reduce.matches)flip.style.setProperty('--tilt',(e.clientY-flip.getBoundingClientRect().top)/flip.offsetHeight*15-7+'deg')}
flip.onpointerleave=()=>flip.style.removeProperty('--tilt')
const tabs=cards.map((card,i)=>{
 const b=document.createElement('button')
 b.textContent='0'+(i+1)
 b.setAttribute('aria-label','Show '+card.querySelector('h2').innerText)
 b.onclick=()=>scrollTo(0,work.offsetTop-70+(work.offsetHeight-$('.stage').offsetHeight)*(i+.35)/4)
 $('#tabs').append(b)
 return b
})
function paint(){
 const range=work.offsetHeight-$('.stage').offsetHeight
 const pos=Math.min(1,Math.max(0,(70-work.getBoundingClientRect().top)/range))||0
 const active=Math.min(3,Math.floor(pos*4))
 cards.forEach((card,i)=>{
 card.classList.toggle('active',active===i)
 tabs[i].setAttribute('aria-pressed',active===i)
 })
 $('.rail div').style.width=pos*100+'%'
 $('#progress').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'
 if(!reduce.matches){
 scene.style.setProperty('--offset',Math.min(scrollY*.09,54)+'px')
 scene.style.setProperty('--spin',scrollY*.14+'deg')
 }
}
addEventListener('scroll',paint,{passive:true})
addEventListener('resize',paint)
paint()
$('#days').oninput=e=>{
 const ok=e.target.value==='30'
 $('#value').value=e.target.value
 $('#answer').textContent=ok?'✓ Supported':'× Contradicted'
 $('#answer').classList.toggle('yes',ok)
}

const tickets = $('.tickets')
const reveal = new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
    tickets.classList.add('arrived')
    reveal.disconnect()
  }
})
reveal.observe(tickets)

const filters = [...document.querySelectorAll('.filters button')]
filters.forEach((button,index)=>button.onclick=()=>{
  filters.forEach(other=>other.setAttribute('aria-pressed',other===button))
  document.querySelectorAll('.repos a').forEach(link=>{
    link.hidden = index !== 0 && Number(link.dataset.group)!==index
  })
})
