
const compactNav = document.getElementById('compactNav');
function handleScroll(){
  if(window.scrollY > 260){
    compactNav.classList.add('is-visible');
  }else{
    compactNav.classList.remove('is-visible');
  }
}
handleScroll();
window.addEventListener('scroll', handleScroll);

const video = document.getElementById('lovetownVideo');
if(video){
  video.addEventListener('error', () => {
    video.setAttribute('poster', 'assets/lovetown-poster.png');
  });
}
