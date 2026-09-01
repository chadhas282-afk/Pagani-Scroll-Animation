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