const video = $('.notchDemo video')
const toggle = $('#toggleVideo')
const modes = [...document.querySelectorAll('.modes button:not(#toggleVideo)')]
let pausedByUser = reduce.matches
function refreshVideo() {
  modes.forEach((button,i)=>button.setAttribute('aria-pressed', Math.floor(video.currentTime/5)%3===i))
  toggle.textContent = video.paused ? '▶' : 'Ⅱ'
  toggle.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video')
}
function playClip(){
  video.play().catch(refreshVideo)
}
modes.forEach((button,i)=>button.onclick=()=>{
  video.currentTime=i*5+0.05
  if(!pausedByUser) playClip()
  refreshVideo()
})
toggle.onclick=()=>{
  pausedByUser=!video.paused
  if(pausedByUser) video.pause()
  else playClip()
}
for(const event of ['timeupdate','play','pause'])video.addEventListener(event,refreshVideo)
refreshVideo()

const screenOut = $('#screen')
const commands = [
  ['hivelane --version',recording.version],
  ["hivelane agents | sls 'routable=yes' |\n>> % { ($_ -split ' +')[0..3] -join ' ' }",recording.rows.join('\n')]
]
let runId=0
async function replay(){
  const id=++runId
  screenOut.replaceChildren()
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
  for(const [command,output] of commands){
    const line=document.createElement('b')
    screenOut.append(line)
    line.textContent='PS > '
    for(const char of command){
      if(id!==runId)return
      line.textContent+=char
      if(!reduce.matches)await wait(21)
    }
    if(!reduce.matches)await wait(320)
    if(id!==runId)return
    for(const row of output.split('\n')){
      const result=document.createElement('span')
      result.textContent='\n'+row.replace('routable=yes','')
      if(row.endsWith('routable=yes')){
        const status=document.createElement('i')
        status.textContent='routable=yes'
        result.append(status)
      }
      screenOut.append(result)
    }
    screenOut.append('\n')
  }
  screenOut.append('PS > ')
}
$('#replay').onclick=replay
let seen=false
function syncDemos(){
  const visible=el=>!document.hidden && el.getBoundingClientRect().top<innerHeight && el.getBoundingClientRect().bottom>0
  if(visible(video) && (cards[0].classList.contains('active')||getComputedStyle(cards[0]).position==='static')){
    if(!pausedByUser && video.paused)playClip()
  }else video.pause()
  if(!seen && visible(screenOut) && (cards[2].classList.contains('active')||getComputedStyle(cards[2]).position==='static')){
    seen=true
    replay()
  }
}
addEventListener('scroll',syncDemos,{passive:true})
addEventListener('resize',syncDemos)
document.addEventListener('visibilitychange',syncDemos)
syncDemos()
