const paths = document.querySelector('#paths')
const labels = document.querySelectorAll('.space b')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const rails = [...document.querySelectorAll('nav a:not(.logo)')]
const artwork = document.querySelector('#work')
const rings = [[139, 47, -25], [151, 59, 28], [153, 68, -38]]
const colors = ['#797ad7','#b9a4d9','#ffb47e','#fff']
paths.innerHTML = rings.map(([x,y,r],j) =>
  `<g transform="translate(150 127) rotate(${r})">
    <ellipse rx="${x}" ry="${y}" fill="none" stroke="${['#8680d8','#c990a0','#9980cc'][j]}" opacity=".65"/>
    ${colors.map(c=>`<circle r="4.3" fill="${c}"/>`).join('')}
  </g>`).join('')
const dots = paths.querySelectorAll('circle')
function animate(ms){
  const t = reduced.matches ? 0 : ms / 1000
  dots.forEach((dot,i)=>{
    const j = Math.floor(i/4)
    const a = i*1.57 + j*2.1 + t*(j===1 ? -.31 : .24)
    const x = rings[j][0]*Math.cos(a), y = rings[j][1]*Math.sin(a)
    dot.setAttribute('cx',x)
    dot.setAttribute('cy',y)
    dot.style.opacity = y<0 && Math.hypot(x,y)<66 ? 0 : 1
  })
  labels.forEach((label,i)=>{
    const a = [3.5,4.9,.4,1.67][i]+.32*Math.sin(t*.51)
    label.style.left = 50+40*Math.cos(a)+'%'
    label.style.top = 50+43*Math.sin(a)+'%'
  })
  if(!reduced.matches) requestAnimationFrame(animate)
}
function scrollState(){
  const offset = artwork.getBoundingClientRect().top / innerHeight
  artwork.style.setProperty('--scale', reduced.matches ? 1 : Math.min(1,Math.max(.68,1.32-offset)))
  const current = innerHeight+scrollY >= document.documentElement.scrollHeight-2 ? '#about' :
    rails.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=innerHeight*.48 && a.hash!=='#work').pop()?.hash
  rails.forEach(a=>a.classList.toggle('active',a.hash===current))
}
addEventListener('scroll',scrollState)
addEventListener('resize',scrollState)
reduced.addEventListener('change',()=>{scrollState();animate(0)})
scrollState()
animate(0)
