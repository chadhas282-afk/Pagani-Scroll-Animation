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
  
  resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;

    this.context.imageSmoothingEnabled = true;
    this.context.imageSmoothingQuality = 'high';
    
    this.render();
  }
  
  preloadImages() {
    return new Promise((resolve) => {
      let loaded = 0;
      for (let i = 1; i <= this.totalFrames; i++) {
        const img = new Image();
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `${this.framePath}/${this.framePrefix}${frameNumber}.jpg`;
        img.onload = () => {
          loaded++;
          if (loaded === this.totalFrames) {
            resolve();
          }
        };
        
        img.onerror = () => {
          console.error(`Failed to load ${img.src}`);
          loaded++;
          if (loaded === this.totalFrames) {
            resolve();
          }
        };
        this.images.push(img);
      }
    });
  }
  
  render() {
    const frameIndex = Math.round(this.currentFrame.frame);
    if (this.images[frameIndex]) {
      const img = this.images[frameIndex];
      
      const hRatio = this.canvas.width / img.width;
      const vRatio = this.canvas.height / img.height;
      const baseRatio = Math.max(hRatio, vRatio);
      const ratio = baseRatio * this.currentFrame.scale; 
      
      const centerShift_x = (this.canvas.width - img.width * ratio) / 2;
      const centerShift_y = (this.canvas.height - img.height * ratio) / 2;
      
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.context.drawImage(
        img, 
        0, 0, img.width, img.height,
        Math.floor(centerShift_x), Math.floor(centerShift_y), 
        Math.floor(img.width * ratio), Math.floor(img.height * ratio)
      );
    }
  }
  
  setupScrollTrigger() {
    
    gsap.to(this.currentFrame, {
      frame: this.totalFrames - 1,
      scale: 1.1, 
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: this.triggerId,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.1 
      },
      onUpdate: () => this.render()
    });
  }
}
