<script>
(function(){
  function getIdFrom(el){
    if(!el) return null;
    const cls = el.className || "";
    const m = cls.match(/e-loop-item-(\d+)/);
    return m ? m[1] : null;
  }

  function setupOnce(){
    const sidebarContainer = document.querySelector('#dd .elementor-loop-container');
    const mainSwiperEl = document.querySelector('#gg .swiper');
    if(!sidebarContainer || !mainSwiperEl || !mainSwiperEl.swiper) return false;

    const swiper = mainSwiperEl.swiper;

    const slides = Array.from(mainSwiperEl.querySelectorAll('.swiper-slide'));
    const idToRealIndex = new Map();
    slides.forEach(slide => {
      if(slide.classList.contains('swiper-slide-duplicate')) return;
      const id = getIdFrom(slide);
      const realIdx = parseInt(slide.getAttribute('data-swiper-slide-index') || '', 10);
      if(id && Number.isInteger(realIdx) && !idToRealIndex.has(id)) {
        idToRealIndex.set(id, realIdx);
      }
    });

    sidebarContainer.addEventListener('click', function(e){
      const item = e.target.closest('[data-elementor-type="loop-item"], .e-loop-item');
      if(!item || !sidebarContainer.contains(item)) return;
      const id = getIdFrom(item);
      if(!id) return;
      const realIdx = idToRealIndex.get(id);
      if(realIdx == null) return;
      if(swiper.params && swiper.params.loop) {
        swiper.slideToLoop(realIdx, 500);
      } else {
        swiper.slideTo(realIdx, 500);
      }
    }, {passive:true});

    return true;
  }

  function init(){
    if(setupOnce()) return;
    let tries = 0;
    const iv = setInterval(() => {
      tries++;
      if(setupOnce() || tries > 40) clearInterval(iv);
    }, 150);
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  document.addEventListener('elementor/swiper/init', init);
  document.addEventListener('elementor/frontend/init', init);
})();
</script>
