import './style.css';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CanvasEngine } from './canvasEngine.js';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

new CanvasEngine('hero-canvas', 176, 'ezgif-frame-', '/frames', '#sequence-container');

new CanvasEngine('second-canvas', 290, 'ezgif-frame-', '/sequence2', '#sequence-container-2');

const cursor = document.querySelector('.cursor');
const moveCursor = (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.1,
    ease: 'power2.out'
  });
};
window.addEventListener('mousemove', moveCursor);

const interactiveElements = document.querySelectorAll('button, .material-item');
interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

gsap.to('.hero-content', {
  opacity: 1,
  y: 0,
  duration: 1.5,
  delay: 0.2,
  ease: 'power3.out'
});

gsap.to('#section-hero', {
  opacity: 0,
  y: -50,
  ease: 'power1.inOut',
  scrollTrigger: {
    trigger: '#sequence-container',
    start: 'top top',
    end: 'top -50%',
    scrub: true
  }
});

gsap.to('.split-left', {
  backgroundPosition: '50% 100%',
  ease: 'none',
  scrollTrigger: {
    trigger: '#section-macro',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});

gsap.to('#sequence-2-text', {
  opacity: 1,
  y: 0,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '#sequence-container-2',
    start: 'top top',
    end: 'top -50%',
    scrub: true
  }
});

gsap.to('#sequence-2-text', {
  opacity: 0,
  y: -20,
  ease: 'power2.in',
  scrollTrigger: {
    trigger: '#sequence-container-2',
    start: 'bottom 150%',
    end: 'bottom 100%',
    scrub: true
  }
});

const narrativeText = document.querySelector('.narrative-text');
const words = narrativeText.innerText.split(' ');
narrativeText.innerHTML = '';
words.forEach(word => {
  const wordContainer = document.createElement('span');
  wordContainer.style.display = 'inline-block';
  wordContainer.style.overflow = 'hidden';
  wordContainer.style.marginRight = '0.25em';
  wordContainer.style.paddingTop = '10px';
  
  const wordInner = document.createElement('span');
  wordInner.style.display = 'inline-block';
  wordInner.classList.add('narrative-word');
  
  word.split('').forEach(char => {
    const charSpan = document.createElement('span');
    charSpan.innerText = char;
    charSpan.classList.add('narrative-char');
    wordInner.appendChild(charSpan);
  });
  
  wordContainer.appendChild(wordInner);
  narrativeText.appendChild(wordContainer);
});

gsap.fromTo('.narrative-word', 
  { y: '100%', opacity: 0, rotateZ: 3 },
  {
    y: '0%',
    opacity: 1,
    rotateZ: 0,
    stagger: 0.02,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#section-narrative',
      start: 'top 80%',
    }
  }
);

gsap.fromTo('.narrative-char', 
  { color: 'rgba(229, 229, 231, 0.2)' },
  {
    color: 'rgba(229, 229, 231, 1)',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '#section-narrative',
      start: 'top 60%',
      end: 'bottom 40%',
      scrub: 1
    }
  }
);

gsap.from('.cta-headline', {
  y: 100,
  opacity: 0,
  scale: 0.9,
  duration: 1.2,
  ease: 'power4.out',
  scrollTrigger: {
    trigger: '#section-cta',
    start: 'top 80%',
  }
});

gsap.from('.cta-sub', {
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.2,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#section-cta',
    start: 'top 80%',
  }
});

gsap.from('.btn-pill', {
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.4,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#section-cta',
    start: 'top 80%',
  }
});

const btn = document.querySelector('.btn-pill');
btn.addEventListener('mousemove', (e) => {
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  
  gsap.to(btn, {
    x: x * 0.4,
    y: y * 0.4,
    duration: 0.3,
    ease: 'power2.out'
  });
});

btn.addEventListener('mouseleave', () => {
  gsap.to(btn, {
    x: 0,
    y: 0,
    duration: 0.8,
    ease: 'elastic.out(1, 0.3)'
  });
});
