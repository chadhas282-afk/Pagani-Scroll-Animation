import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class CanvasEngine {
  constructor(canvasId, totalFrames, framePrefix, framePath, triggerId) {
    this.canvas = document.getElementById(canvasId);
    this.context = this.canvas.getContext('2d');
    this.totalFrames = totalFrames;
    this.framePrefix = framePrefix;
    this.framePath = framePath;
    this.triggerId = triggerId;
    
    this.images = [];
     this.currentFrame = { frame: 0, scale: 1.0 };
    
    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);
    
    this.init();
  }
  
  async init() {
    this.resize();
    await this.preloadImages();
    this.render();
    this.setupScrollTrigger();
  }
  