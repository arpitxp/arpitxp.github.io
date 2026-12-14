const $ = selector => document.querySelector(selector)
const scene = $('.scene'), hero = $('#start'), band = $('#band'), pause = $('#pause')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let still = reduced.matches, frame = 0, pointerX = 0, pointerY = 0
let travel = 0
$('.mast').append($('.rings'))
const sparks = $('.sparks')
const particles = document.createDocumentFragment()
for (let i=0; i < (innerWidth < 700 ? 15 : 34); i++){
  const speck = document.createElement('i')
  speck.style.cssText = 'width:'+(1+Math.random()*3)+'px;height:'+(2+Math.random()*4)+'px;left:'+Math.random()*96+'%;top:'+(32+Math.random()*64)+'%;animation-duration:'+(5+Math.random()*8)+'s;animation-delay:-'+Math.random()*10+'s'
  particles.append(speck)
}
sparks.append(particles)
function paint(){
  frame = 0
  if(still)return
  const p = Math.min(1, Math.max(0,scrollY / travel))
  scene.style.setProperty('--p',p.toFixed(4))
  const mult = still ? 0 : (1-p)
  scene.style.setProperty('--x', pointerX*mult+'px')
  scene.style.setProperty('--y', pointerY*mult+'px')
}
function queue(){if(!frame)frame=requestAnimationFrame(paint)}
function measure(){
  travel = Math.max(1,hero.offsetHeight - scene.offsetHeight)
  queue()
}
function motion(){
  document.body.classList.toggle('still',still)
  pause.title = still ? 'Play animation' : 'Pause animation'
  pause.setAttribute('aria-label',pause.title)
  measure()
}
pause.hidden = band.hidden = false
pause.onclick = () => { still = !still; motion() }
band.onclick = () => {
  const active = scene.classList.toggle('on')
  band.setAttribute('aria-pressed',String(active))
  band.textContent = active ? 'Hide signals' : 'Show signals'
}
reduced.addEventListener('change',event => {still=event.matches; motion()})
addEventListener('resize',measure)
addEventListener('scroll',() => { if(!still && scrollY < travel + innerHeight)queue() },{passive:true})
scene.addEventListener('pointermove',e=>{
  if(still || e.pointerType!=='mouse')return
  pointerX = (e.clientX/innerWidth - .5)*14
  pointerY = (e.clientY/innerHeight - .5)*9
  queue()
})
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
    scene.classList.toggle('still',!entry.isIntersecting)
    if(entry.isIntersecting)queue()
  }).observe(scene)
}
motion()
