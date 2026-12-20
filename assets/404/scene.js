(() => {
  const digits = document.querySelector('.error-sheet .digits');
  const scene = document.querySelector('.reading-camp');
  function setScattered(scattered) {
    digits.classList.toggle('scattered', scattered);
    digits.setAttribute('aria-label', scattered ? '404，恢复排列' : '404，打乱数字');
  }
  digits.onclick = () => setScattered(!digits.classList.contains('scattered'));

  // 手动翻页时从头播放，切换深浅色仍由主题的灯泡控制。
  const leaf = scene.querySelector('.turning-page');
  scene.onclick = () => {
    const turn = leaf.getAnimations?.().find(animation => animation.animationName === 'page-turn');
    if (turn) turn.currentTime = 0;
    else leaf.classList.toggle('turned');
  };
})();
