import { q as createSignal, l as createEffect, K as onMount, v as getNextElement, n as createRenderEffect, h as className, V as setStyleProperty, J as onCleanup, a4 as use, a2 as template, a7 as useLanguage, a6 as useI18n, m as createMemo, w as getNextMarker, z as insert, i as createComponent, a0 as style, T as setAttribute } from "./i18n-DybgTfgx.js";
import { T as Title, M as Meta } from "./index-B1j_eqcs.js";
import { g as github, c as config } from "./config-BPJui2Ai.js";
import { L as LanguagePicker } from "./language-picker-gzo85X_t.js";
import { L as LocaleLinks } from "./locale-links-CwHJFdEx.js";
import { c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { A } from "./components-UdgiSx56.js";
import "./query-BzeN8g1a.js";
import "./dropdown-C7nMt3Om.js";
import "./icon-DaAPixBy.js";
var _tmpl$$1 = /* @__PURE__ */ template(`<div>`);
const defaultConfig = {
  placement: [0.5, -0.15],
  color: "#ffffff",
  speed: 0.8,
  spread: 0.5,
  length: 4,
  width: 0.15,
  pulsating: [0.95, 1.1],
  distance: 3.5,
  saturation: 0.35,
  noiseAmount: 0.15,
  distortion: 0.05,
  opacity: 0.325,
  particles: {
    enabled: true,
    amount: 70,
    size: [1.25, 1.5],
    speed: 0.75,
    opacity: 0.9,
    drift: 1.5
  }
};
const hexToRgb = (hex) => {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : [1, 1, 1];
};
const getAnchorAndDir = (placement, w, h) => {
  const [px, py] = placement;
  const outside = 0.2;
  let anchorX = px * w;
  let anchorY = py * h;
  let dirX = 0;
  let dirY = 0;
  const centerX = 0.5;
  const centerY = 0.5;
  if (py <= 0.25) {
    anchorY = -outside * h + py * h;
    dirY = 1;
    dirX = (centerX - px) * 0.5;
  } else if (py >= 0.75) {
    anchorY = (1 + outside) * h - (1 - py) * h;
    dirY = -1;
    dirX = (centerX - px) * 0.5;
  } else if (px <= 0.25) {
    anchorX = -outside * w + px * w;
    dirX = 1;
    dirY = (centerY - py) * 0.5;
  } else if (px >= 0.75) {
    anchorX = (1 + outside) * w - (1 - px) * w;
    dirX = -1;
    dirY = (centerY - py) * 0.5;
  } else {
    dirY = 1;
  }
  const len = Math.sqrt(dirX * dirX + dirY * dirY);
  if (len > 0) {
    dirX /= len;
    dirY /= len;
  }
  return {
    anchor: [anchorX, anchorY],
    dir: [dirX, dirY]
  };
};
const WGSL_SHADER = `
  struct Uniforms {
    iTime: f32,
    _pad0: f32,
    iResolution: vec2<f32>,
    lightPos: vec2<f32>,
    lightDir: vec2<f32>,
    color: vec3<f32>, 
    speed: f32,
    lightSpread: f32,
    lightLength: f32,
    sourceWidth: f32,
    pulsating: f32,
    pulsatingMin: f32,
    pulsatingMax: f32,
    fadeDistance: f32,
    saturation: f32,
    noiseAmount: f32,
    distortion: f32,
    particlesEnabled: f32,
    particleAmount: f32,
    particleSizeMin: f32,
    particleSizeMax: f32,
    particleSpeed: f32,
    particleOpacity: f32,
    particleDrift: f32,
    _pad1: f32,
    _pad2: f32,
  };

  @group(0) @binding(0) var<uniform> uniforms: Uniforms;

  struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) vUv: vec2<f32>,
  };

  @vertex
  fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
    var positions = array<vec2<f32>, 3>(
      vec2<f32>(-1.0, -1.0),
      vec2<f32>(3.0, -1.0),
      vec2<f32>(-1.0, 3.0)
    );
    
    var output: VertexOutput;
    let pos = positions[vertexIndex];
    output.position = vec4<f32>(pos, 0.0, 1.0);
    output.vUv = pos * 0.5 + 0.5;
    return output;
  }

  fn hash(p: vec2<f32>) -> f32 {
    let p3 = fract(p.xyx * 0.1031);
    return fract((p3.x + p3.y) * p3.z + dot(p3, p3.yzx + 33.33));
  }

  fn hash2(p: vec2<f32>) -> vec2<f32> {
    let n = sin(dot(p, vec2<f32>(41.0, 289.0)));
    return fract(vec2<f32>(n * 262144.0, n * 32768.0));
  }

  fn fastNoise(st: vec2<f32>) -> f32 {
    return fract(sin(dot(st, vec2<f32>(12.9898, 78.233))) * 43758.5453);
  }

  fn lightStrengthCombined(lightSource: vec2<f32>, lightRefDirection: vec2<f32>, coord: vec2<f32>) -> f32 {
    let sourceToCoord = coord - lightSource;
    let distSq = dot(sourceToCoord, sourceToCoord);
    let distance = sqrt(distSq);
    
    let baseSize = min(uniforms.iResolution.x, uniforms.iResolution.y);
    let maxDistance = max(baseSize * uniforms.lightLength, 0.001);
    if (distance > maxDistance) {
      return 0.0;
    }
    
    let invDist = 1.0 / max(distance, 0.001);
    let dirNorm = sourceToCoord * invDist;
    let cosAngle = dot(dirNorm, lightRefDirection);
    
    if (cosAngle < 0.0) {
      return 0.0;
    }

    let side = dot(dirNorm, vec2<f32>(-lightRefDirection.y, lightRefDirection.x));
    let time = uniforms.iTime;
    let speed = uniforms.speed;
    
    let asymNoise = fastNoise(vec2<f32>(side * 6.0 + time * 0.12, distance * 0.004 + cosAngle * 2.0));
    let asymShift = (asymNoise - 0.5) * uniforms.distortion * 0.6;
    
    let distortPhase = time * 1.4 + distance * 0.006 + cosAngle * 4.5 + side * 1.7;
    let distortedAngle = cosAngle + uniforms.distortion * sin(distortPhase) * 0.22 + asymShift;
    
    let flickerSeed = cosAngle * 9.0 + side * 4.0 + time * speed * 0.35;
    let flicker = 0.86 + fastNoise(vec2<f32>(flickerSeed, distance * 0.01)) * 0.28;
    
    let asymSpread = max(uniforms.lightSpread * (0.9 + (asymNoise - 0.5) * 0.25), 0.001);
    let spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / asymSpread);
    let lengthFalloff = clamp(1.0 - distance / maxDistance, 0.0, 1.0);
    
    let fadeMaxDist = max(baseSize * uniforms.fadeDistance, 0.001);
    let fadeFalloff = clamp((fadeMaxDist - distance) / fadeMaxDist, 0.0, 1.0);
    
    var pulse: f32 = 1.0;
    if (uniforms.pulsating > 0.5) {
      let pulseCenter = (uniforms.pulsatingMin + uniforms.pulsatingMax) * 0.5;
      let pulseAmplitude = (uniforms.pulsatingMax - uniforms.pulsatingMin) * 0.5;
      pulse = pulseCenter + pulseAmplitude * sin(time * speed * 3.0);
    }

    let timeSpeed = time * speed;
    let wave = 0.5
      + 0.25 * sin(cosAngle * 28.0 + side * 8.0 + timeSpeed * 1.2)
      + 0.18 * cos(cosAngle * 22.0 - timeSpeed * 0.95 + side * 6.0)
      + 0.12 * sin(cosAngle * 35.0 + timeSpeed * 1.6 + asymNoise * 3.0);
    let minStrength = 0.14 + asymNoise * 0.06;
    let baseStrength = max(clamp(wave * (0.85 + asymNoise * 0.3), 0.0, 1.0), minStrength);

    let lightStrength = baseStrength * lengthFalloff * fadeFalloff * spreadFactor * pulse * flicker;
    let ambientLight = (0.06 + asymNoise * 0.04) * lengthFalloff * fadeFalloff * spreadFactor;

    return max(lightStrength, ambientLight);
  }

  fn particle(coord: vec2<f32>, particlePos: vec2<f32>, size: f32) -> f32 {
    let delta = coord - particlePos;
    let distSq = dot(delta, delta);
    let sizeSq = size * size;
    
    if (distSq > sizeSq * 9.0) {
      return 0.0;
    }
    
    let d = sqrt(distSq);
    let core = smoothstep(size, size * 0.35, d);
    let glow = smoothstep(size * 3.0, 0.0, d) * 0.55;
    return core + glow;
  }

  fn renderParticles(coord: vec2<f32>, lightSource: vec2<f32>, lightDir: vec2<f32>) -> f32 {
    if (uniforms.particlesEnabled < 0.5 || uniforms.particleAmount < 1.0) {
      return 0.0;
    }

    var particleSum: f32 = 0.0;
    let particleCount = i32(uniforms.particleAmount);
    let time = uniforms.iTime * uniforms.particleSpeed;
    let perpDir = vec2<f32>(-lightDir.y, lightDir.x);
    let baseSize = min(uniforms.iResolution.x, uniforms.iResolution.y);
    let maxDist = max(baseSize * uniforms.lightLength, 1.0);
    let spreadScale = uniforms.lightSpread * baseSize * 0.65;
    let coneHalfWidth = uniforms.lightSpread * baseSize * 0.55;
    
    for (var i: i32 = 0; i < particleCount; i = i + 1) {
      let fi = f32(i);
      let seed = vec2<f32>(fi * 127.1, fi * 311.7);
      let rnd = hash2(seed);
      
      let lifeDuration = 2.0 + hash(seed + vec2<f32>(19.0, 73.0)) * 3.0;
      let lifeOffset = hash(seed + vec2<f32>(91.0, 37.0)) * lifeDuration;
      let lifeProgress = fract((time + lifeOffset) / lifeDuration);
      
      let fadeIn = smoothstep(0.0, 0.2, lifeProgress);
      let fadeOut = 1.0 - smoothstep(0.8, 1.0, lifeProgress);
      let lifeFade = fadeIn * fadeOut;
      if (lifeFade < 0.01) {
        continue;
      }
      
      let alongLight = rnd.x * maxDist * 0.8;
      let perpOffset = (rnd.y - 0.5) * spreadScale;
      
      let floatPhase = rnd.y * 6.28318 + fi * 0.37;
      let floatSpeed = 0.35 + rnd.x * 0.9;
      let drift = vec2<f32>(
        sin(time * floatSpeed + floatPhase),
        cos(time * floatSpeed * 0.85 + floatPhase * 1.3)
      ) * uniforms.particleDrift * baseSize * 0.08;
      
      let wobble = vec2<f32>(
        sin(time * 1.4 + floatPhase * 2.1),
        cos(time * 1.1 + floatPhase * 1.6)
      ) * uniforms.particleDrift * baseSize * 0.03;
      
      let flowOffset = (rnd.x - 0.5) * baseSize * 0.12 + fract(time * 0.06 + rnd.y) * baseSize * 0.1;
      
      let basePos = lightSource + lightDir * (alongLight + flowOffset) + perpDir * perpOffset + drift + wobble;
      
      let toParticle = basePos - lightSource;
      let projLen = dot(toParticle, lightDir);
      if (projLen < 0.0 || projLen > maxDist) {
        continue;
      }
      
      let sideDist = abs(dot(toParticle, perpDir));
      if (sideDist > coneHalfWidth) {
        continue;
      }
      
      let size = mix(uniforms.particleSizeMin, uniforms.particleSizeMax, rnd.x);
      let twinkle = 0.7 + 0.3 * sin(time * (1.5 + rnd.y * 2.0) + floatPhase);
      let distFade = 1.0 - smoothstep(maxDist * 0.2, maxDist * 0.95, projLen);
      if (distFade < 0.01) {
        continue;
      }
      
      let p = particle(coord, basePos, size);
      if (p > 0.0) {
        particleSum = particleSum + p * lifeFade * twinkle * distFade * uniforms.particleOpacity;
        if (particleSum >= 1.0) {
          break;
        }
      }
    }
    
    return min(particleSum, 1.0);
  }

  @fragment
  fn fragmentMain(@builtin(position) fragCoord: vec4<f32>, @location(0) vUv: vec2<f32>) -> @location(0) vec4<f32> {
    let coord = vec2<f32>(fragCoord.x, fragCoord.y);
    
    let normalizedX = (coord.x / uniforms.iResolution.x) - 0.5;
    let widthOffset = -normalizedX * uniforms.sourceWidth * uniforms.iResolution.x;
    
    let perpDir = vec2<f32>(-uniforms.lightDir.y, uniforms.lightDir.x);
    let adjustedLightPos = uniforms.lightPos + perpDir * widthOffset;
    
    let lightValue = lightStrengthCombined(adjustedLightPos, uniforms.lightDir, coord);
    
    if (lightValue < 0.001) {
      let particles = renderParticles(coord, adjustedLightPos, uniforms.lightDir);
      if (particles < 0.001) {
        return vec4<f32>(0.0, 0.0, 0.0, 0.0);
      }
      let particleBrightness = particles * 1.8;
      return vec4<f32>(uniforms.color * particleBrightness, particles * 0.9);
    }

    var fragColor = vec4<f32>(lightValue, lightValue, lightValue, lightValue);

    if (uniforms.noiseAmount > 0.01) {
      let n = fastNoise(coord * 0.5 + uniforms.iTime * 0.5);
      let grain = mix(1.0, n, uniforms.noiseAmount * 0.5);
      fragColor = vec4<f32>(fragColor.rgb * grain, fragColor.a);
    }

    let brightness = 1.0 - (coord.y / uniforms.iResolution.y);
    fragColor = vec4<f32>(
      fragColor.x * (0.15 + brightness * 0.85),
      fragColor.y * (0.35 + brightness * 0.65),
      fragColor.z * (0.55 + brightness * 0.45),
      fragColor.a
    );

    if (abs(uniforms.saturation - 1.0) > 0.01) {
      let gray = dot(fragColor.rgb, vec3<f32>(0.299, 0.587, 0.114));
      fragColor = vec4<f32>(mix(vec3<f32>(gray), fragColor.rgb, uniforms.saturation), fragColor.a);
    }

    fragColor = vec4<f32>(fragColor.rgb * uniforms.color, fragColor.a);
    
    let particles = renderParticles(coord, adjustedLightPos, uniforms.lightDir);
    if (particles > 0.001) {
      let particleBrightness = particles * 1.8;
      fragColor = vec4<f32>(fragColor.rgb + uniforms.color * particleBrightness, max(fragColor.a, particles * 0.9));
    }
    
    return fragColor;
  }
`;
const UNIFORM_BUFFER_SIZE = 144;
function updateUniformBuffer(buffer, data) {
  buffer[0] = data.iTime;
  buffer[2] = data.iResolution[0];
  buffer[3] = data.iResolution[1];
  buffer[4] = data.lightPos[0];
  buffer[5] = data.lightPos[1];
  buffer[6] = data.lightDir[0];
  buffer[7] = data.lightDir[1];
  buffer[8] = data.color[0];
  buffer[9] = data.color[1];
  buffer[10] = data.color[2];
  buffer[11] = data.speed;
  buffer[12] = data.lightSpread;
  buffer[13] = data.lightLength;
  buffer[14] = data.sourceWidth;
  buffer[15] = data.pulsating;
  buffer[16] = data.pulsatingMin;
  buffer[17] = data.pulsatingMax;
  buffer[18] = data.fadeDistance;
  buffer[19] = data.saturation;
  buffer[20] = data.noiseAmount;
  buffer[21] = data.distortion;
  buffer[22] = data.particlesEnabled;
  buffer[23] = data.particleAmount;
  buffer[24] = data.particleSizeMin;
  buffer[25] = data.particleSizeMax;
  buffer[26] = data.particleSpeed;
  buffer[27] = data.particleOpacity;
  buffer[28] = data.particleDrift;
}
function Spotlight(props) {
  let containerRef;
  let canvasRef = null;
  let deviceRef = null;
  let contextRef = null;
  let pipelineRef = null;
  let uniformBufferRef = null;
  let bindGroupRef = null;
  let animationIdRef = null;
  let cleanupFunctionRef = null;
  let uniformDataRef = null;
  let uniformArrayRef = null;
  let configRef = props.config();
  let frameCount = 0;
  const [isVisible, setIsVisible] = createSignal(false);
  createEffect(() => {
    configRef = props.config();
  });
  onMount(() => {
    if (!containerRef) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      setIsVisible(entry.isIntersecting);
    }, {
      threshold: 0.1
    });
    observer.observe(containerRef);
    onCleanup(() => {
      observer.disconnect();
    });
  });
  createEffect(() => {
    const visible = isVisible();
    const config2 = props.config();
    if (!visible || !containerRef) {
      return;
    }
    if (cleanupFunctionRef) {
      cleanupFunctionRef();
      cleanupFunctionRef = null;
    }
    const initializeWebGPU = async () => {
      if (!containerRef) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 10));
      if (!containerRef) {
        return;
      }
      if (!navigator.gpu) {
        console.warn("WebGPU is not supported in this browser");
        return;
      }
      const adapter = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
      });
      if (!adapter) {
        console.warn("Failed to get WebGPU adapter");
        return;
      }
      const device = await adapter.requestDevice();
      deviceRef = device;
      const canvas = document.createElement("canvas");
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvasRef = canvas;
      while (containerRef.firstChild) {
        containerRef.removeChild(containerRef.firstChild);
      }
      containerRef.appendChild(canvas);
      const context = canvas.getContext("webgpu");
      if (!context) {
        console.warn("Failed to get WebGPU context");
        return;
      }
      contextRef = context;
      const presentationFormat = navigator.gpu.getPreferredCanvasFormat();
      context.configure({
        device,
        format: presentationFormat,
        alphaMode: "premultiplied"
      });
      const shaderModule = device.createShaderModule({
        code: WGSL_SHADER
      });
      const uniformBuffer = device.createBuffer({
        size: UNIFORM_BUFFER_SIZE,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });
      uniformBufferRef = uniformBuffer;
      const bindGroupLayout = device.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      });
      const bindGroup = device.createBindGroup({
        layout: bindGroupLayout,
        entries: [{
          binding: 0,
          resource: {
            buffer: uniformBuffer
          }
        }]
      });
      bindGroupRef = bindGroup;
      const pipelineLayout = device.createPipelineLayout({
        bindGroupLayouts: [bindGroupLayout]
      });
      const pipeline = device.createRenderPipeline({
        layout: pipelineLayout,
        vertex: {
          module: shaderModule,
          entryPoint: "vertexMain"
        },
        fragment: {
          module: shaderModule,
          entryPoint: "fragmentMain",
          targets: [{
            format: presentationFormat,
            blend: {
              color: {
                srcFactor: "src-alpha",
                dstFactor: "one-minus-src-alpha",
                operation: "add"
              },
              alpha: {
                srcFactor: "one",
                dstFactor: "one-minus-src-alpha",
                operation: "add"
              }
            }
          }]
        },
        primitive: {
          topology: "triangle-list"
        }
      });
      pipelineRef = pipeline;
      const {
        clientWidth: wCSS,
        clientHeight: hCSS
      } = containerRef;
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = wCSS * dpr;
      const h = hCSS * dpr;
      const {
        anchor,
        dir
      } = getAnchorAndDir(config2.placement, w, h);
      uniformDataRef = {
        iTime: 0,
        iResolution: [w, h],
        lightPos: anchor,
        lightDir: dir,
        color: hexToRgb(config2.color),
        speed: config2.speed,
        lightSpread: config2.spread,
        lightLength: config2.length,
        sourceWidth: config2.width,
        pulsating: config2.pulsating !== false ? 1 : 0,
        pulsatingMin: config2.pulsating !== false ? config2.pulsating[0] : 1,
        pulsatingMax: config2.pulsating !== false ? config2.pulsating[1] : 1,
        fadeDistance: config2.distance,
        saturation: config2.saturation,
        noiseAmount: config2.noiseAmount,
        distortion: config2.distortion,
        particlesEnabled: config2.particles.enabled ? 1 : 0,
        particleAmount: config2.particles.amount,
        particleSizeMin: config2.particles.size[0],
        particleSizeMax: config2.particles.size[1],
        particleSpeed: config2.particles.speed,
        particleOpacity: config2.particles.opacity,
        particleDrift: config2.particles.drift
      };
      const updatePlacement = () => {
        if (!containerRef || !canvasRef || !uniformDataRef) {
          return;
        }
        const dpr2 = Math.min(window.devicePixelRatio, 2);
        const {
          clientWidth: wCSS2,
          clientHeight: hCSS2
        } = containerRef;
        const w2 = Math.floor(wCSS2 * dpr2);
        const h2 = Math.floor(hCSS2 * dpr2);
        canvasRef.width = w2;
        canvasRef.height = h2;
        uniformDataRef.iResolution = [w2, h2];
        const {
          anchor: anchor2,
          dir: dir2
        } = getAnchorAndDir(configRef.placement, w2, h2);
        uniformDataRef.lightPos = anchor2;
        uniformDataRef.lightDir = dir2;
      };
      const loop = (t) => {
        if (!deviceRef || !contextRef || !pipelineRef || !uniformBufferRef || !bindGroupRef || !uniformDataRef) {
          return;
        }
        const timeSeconds = t * 1e-3;
        uniformDataRef.iTime = timeSeconds;
        frameCount++;
        if (props.onAnimationFrame && frameCount % 2 === 0) {
          const pulsatingMin = configRef.pulsating !== false ? configRef.pulsating[0] : 1;
          const pulsatingMax = configRef.pulsating !== false ? configRef.pulsating[1] : 1;
          const pulseCenter = (pulsatingMin + pulsatingMax) * 0.5;
          const pulseAmplitude = (pulsatingMax - pulsatingMin) * 0.5;
          const pulseValue = configRef.pulsating !== false ? pulseCenter + pulseAmplitude * Math.sin(timeSeconds * configRef.speed * 3) : 1;
          const baseIntensity1 = 0.45 + 0.15 * Math.sin(timeSeconds * configRef.speed * 1.5);
          const baseIntensity2 = 0.3 + 0.2 * Math.cos(timeSeconds * configRef.speed * 1.1);
          const intensity = Math.max((baseIntensity1 + baseIntensity2) * pulseValue, 0.55);
          props.onAnimationFrame({
            time: timeSeconds,
            intensity,
            pulseValue: Math.max(pulseValue, 0.9)
          });
        }
        try {
          if (!uniformArrayRef) {
            uniformArrayRef = new Float32Array(36);
          }
          updateUniformBuffer(uniformArrayRef, uniformDataRef);
          deviceRef.queue.writeBuffer(uniformBufferRef, 0, uniformArrayRef.buffer);
          const commandEncoder = deviceRef.createCommandEncoder();
          const textureView = contextRef.getCurrentTexture().createView();
          const renderPass = commandEncoder.beginRenderPass({
            colorAttachments: [{
              view: textureView,
              clearValue: {
                r: 0,
                g: 0,
                b: 0,
                a: 0
              },
              loadOp: "clear",
              storeOp: "store"
            }]
          });
          renderPass.setPipeline(pipelineRef);
          renderPass.setBindGroup(0, bindGroupRef);
          renderPass.draw(3);
          renderPass.end();
          deviceRef.queue.submit([commandEncoder.finish()]);
          animationIdRef = requestAnimationFrame(loop);
        } catch (error) {
          console.warn("WebGPU rendering error:", error);
          return;
        }
      };
      window.addEventListener("resize", updatePlacement);
      updatePlacement();
      animationIdRef = requestAnimationFrame(loop);
      cleanupFunctionRef = () => {
        if (animationIdRef) {
          cancelAnimationFrame(animationIdRef);
          animationIdRef = null;
        }
        window.removeEventListener("resize", updatePlacement);
        if (uniformBufferRef) {
          uniformBufferRef.destroy();
          uniformBufferRef = null;
        }
        if (deviceRef) {
          deviceRef.destroy();
          deviceRef = null;
        }
        if (canvasRef && canvasRef.parentNode) {
          canvasRef.parentNode.removeChild(canvasRef);
        }
        canvasRef = null;
        contextRef = null;
        pipelineRef = null;
        bindGroupRef = null;
        uniformDataRef = null;
      };
    };
    void initializeWebGPU();
    onCleanup(() => {
      if (cleanupFunctionRef) {
        cleanupFunctionRef();
        cleanupFunctionRef = null;
      }
    });
  });
  createEffect(() => {
    if (!uniformDataRef || !containerRef) {
      return;
    }
    const config2 = props.config();
    uniformDataRef.color = hexToRgb(config2.color);
    uniformDataRef.speed = config2.speed;
    uniformDataRef.lightSpread = config2.spread;
    uniformDataRef.lightLength = config2.length;
    uniformDataRef.sourceWidth = config2.width;
    uniformDataRef.pulsating = config2.pulsating !== false ? 1 : 0;
    uniformDataRef.pulsatingMin = config2.pulsating !== false ? config2.pulsating[0] : 1;
    uniformDataRef.pulsatingMax = config2.pulsating !== false ? config2.pulsating[1] : 1;
    uniformDataRef.fadeDistance = config2.distance;
    uniformDataRef.saturation = config2.saturation;
    uniformDataRef.noiseAmount = config2.noiseAmount;
    uniformDataRef.distortion = config2.distortion;
    uniformDataRef.particlesEnabled = config2.particles.enabled ? 1 : 0;
    uniformDataRef.particleAmount = config2.particles.amount;
    uniformDataRef.particleSizeMin = config2.particles.size[0];
    uniformDataRef.particleSizeMax = config2.particles.size[1];
    uniformDataRef.particleSpeed = config2.particles.speed;
    uniformDataRef.particleOpacity = config2.particles.opacity;
    uniformDataRef.particleDrift = config2.particles.drift;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const {
      clientWidth: wCSS,
      clientHeight: hCSS
    } = containerRef;
    const {
      anchor,
      dir
    } = getAnchorAndDir(config2.placement, wCSS * dpr, hCSS * dpr);
    uniformDataRef.lightPos = anchor;
    uniformDataRef.lightDir = dir;
  });
  return (() => {
    var _el$ = getNextElement(_tmpl$$1);
    var _ref$ = containerRef;
    typeof _ref$ === "function" ? use(_ref$, _el$) : containerRef = _el$;
    createRenderEffect((_p$) => {
      var _v$ = `spotlight-container ${props.class ?? ""}`.trim(), _v$2 = props.config().opacity;
      _v$ !== _p$.e && className(_el$, _p$.e = _v$);
      _v$2 !== _p$.t && setStyleProperty(_el$, "opacity", _p$.t = _v$2);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    return _el$;
  })();
}
var _tmpl$ = /* @__PURE__ */ template(`<svg xmlns=http://www.w3.org/2000/svg width=179 height=32 viewBox="0 0 179 32"fill=none><title>OpenWriter</title><g transform=scale(0.7619)><rect x=6.30 y=7.50 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=6.30 y=29.10 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=6.30 y=12.90 width=10.80 height=16.20 fill=#4B4646></rect><rect x=24.30 y=7.50 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=40.50 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=40.50 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=23.70 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=34.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=29.70 y=12.90 width=10.80 height=10.80 fill=#4B4646></rect><rect x=53.10 y=7.50 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=63.90 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=18.30 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=53.10 y=29.10 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=53.10 y=12.90 width=5.40 height=5.40 fill=#4B4646></rect><rect x=71.10 y=7.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=7.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=12.90 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=81.90 y=18.30 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=94.50 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=105.30 y=23.70 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=99.90 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=128.70 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=12.90 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=134.10 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=141.30 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=141.30 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=164.70 y=12.90 width=16.20 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=204.30 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=18.30 width=16.20 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=12.90 width=5.40 height=5.40 fill=#4B4646></rect><rect x=211.50 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=222.30 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=12.90 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=227.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=29.10 width=5.40 height=5.40 fill=#F1ECEC>`), _tmpl$2 = /* @__PURE__ */ template(`<div data-page=black><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><header data-component=header></header><main data-component=content><div data-slot=hero><h1></h1><p></p></div><div data-slot=hero-black><svg width=591 height=90 viewBox="0 0 591 90"fill=none xmlns=http://www.w3.org/2000/svg><defs><linearGradient id=hero-black-fill-gradient x1=290.82 y1=1.57422 x2=290.82 y2=87.0326 gradientUnits=userSpaceOnUse><stop stop-color=white></stop><stop offset=1 stop-color=white stop-opacity=0></stop></linearGradient><linearGradient id=hero-black-stroke-gradient x1=290.82 y1=2.03255 x2=290.82 y2=87.0325 gradientUnits=userSpaceOnUse><stop></stop><stop offset=1 stop-color=white stop-opacity=0></stop></linearGradient><linearGradient id=hero-black-shimmer-gradient x1=0 y1=0 x2=591 y2=0 gradientUnits=userSpaceOnUse><stop stop-color=transparent></stop><stop></stop><stop stop-color=transparent></stop></linearGradient><linearGradient id=hero-black-top-glow x1=290.82 y1=0 x2=290.82 y2=45 gradientUnits=userSpaceOnUse><stop offset=0></stop><stop offset=1 stop-color=transparent></stop></linearGradient><linearGradient id=hero-black-shimmer-mask x1=290.82 y1=0 x2=290.82 y2=50 gradientUnits=userSpaceOnUse><stop offset=0 stop-color=white></stop><stop offset=0.8 stop-color=white stop-opacity=0.5></stop><stop offset=1 stop-color=white stop-opacity=0></stop></linearGradient><mask id=shimmer-top-mask><rect x=0 y=0 width=591 height=90 fill=url(#hero-black-shimmer-mask)></rect></mask></defs><g transform="translate(44.8 0) scale(2.142857)"data-slot=black-base fill=url(#hero-black-fill-gradient) stroke=url(#hero-black-stroke-gradient) stroke-width=0.7><rect x=6.30 y=7.50 width=10.80 height=5.40></rect><rect x=0.90 y=12.90 width=5.40 height=5.40></rect><rect x=17.10 y=12.90 width=5.40 height=5.40></rect><rect x=0.90 y=18.30 width=5.40 height=5.40></rect><rect x=17.10 y=18.30 width=5.40 height=5.40></rect><rect x=0.90 y=23.70 width=5.40 height=5.40></rect><rect x=17.10 y=23.70 width=5.40 height=5.40></rect><rect x=6.30 y=29.10 width=10.80 height=5.40></rect><rect x=6.30 y=12.90 width=10.80 height=16.20></rect><rect x=24.30 y=7.50 width=16.20 height=5.40></rect><rect x=24.30 y=12.90 width=5.40 height=5.40></rect><rect x=40.50 y=12.90 width=5.40 height=5.40></rect><rect x=24.30 y=18.30 width=5.40 height=5.40></rect><rect x=40.50 y=18.30 width=5.40 height=5.40></rect><rect x=24.30 y=23.70 width=16.20 height=5.40></rect><rect x=24.30 y=29.10 width=5.40 height=5.40></rect><rect x=24.30 y=34.50 width=5.40 height=5.40></rect><rect x=29.70 y=12.90 width=10.80 height=10.80></rect><rect x=53.10 y=7.50 width=10.80 height=5.40></rect><rect x=47.70 y=12.90 width=5.40 height=5.40></rect><rect x=63.90 y=12.90 width=5.40 height=5.40></rect><rect x=47.70 y=18.30 width=16.20 height=5.40></rect><rect x=47.70 y=23.70 width=5.40 height=5.40></rect><rect x=53.10 y=29.10 width=10.80 height=5.40></rect><rect x=53.10 y=12.90 width=5.40 height=5.40></rect><rect x=71.10 y=7.50 width=5.40 height=5.40></rect><rect x=87.30 y=7.50 width=5.40 height=5.40></rect><rect x=71.10 y=12.90 width=10.80 height=5.40></rect><rect x=87.30 y=12.90 width=5.40 height=5.40></rect><rect x=71.10 y=18.30 width=5.40 height=5.40></rect><rect x=81.90 y=18.30 width=10.80 height=5.40></rect><rect x=71.10 y=23.70 width=5.40 height=5.40></rect><rect x=87.30 y=23.70 width=5.40 height=5.40></rect><rect x=71.10 y=29.10 width=5.40 height=5.40></rect><rect x=87.30 y=29.10 width=5.40 height=5.40></rect><rect x=94.50 y=7.50 width=5.40 height=5.40></rect><rect x=110.70 y=7.50 width=5.40 height=5.40></rect><rect x=94.50 y=12.90 width=5.40 height=5.40></rect><rect x=110.70 y=12.90 width=5.40 height=5.40></rect><rect x=94.50 y=18.30 width=5.40 height=5.40></rect><rect x=110.70 y=18.30 width=5.40 height=5.40></rect><rect x=94.50 y=23.70 width=5.40 height=5.40></rect><rect x=105.30 y=23.70 width=10.80 height=5.40></rect><rect x=99.90 y=29.10 width=10.80 height=5.40></rect><rect x=117.90 y=7.50 width=5.40 height=5.40></rect><rect x=128.70 y=7.50 width=10.80 height=5.40></rect><rect x=117.90 y=12.90 width=10.80 height=5.40></rect><rect x=134.10 y=12.90 width=5.40 height=5.40></rect><rect x=117.90 y=18.30 width=5.40 height=5.40></rect><rect x=117.90 y=23.70 width=5.40 height=5.40></rect><rect x=117.90 y=29.10 width=5.40 height=5.40></rect><rect x=141.30 y=7.50 width=10.80 height=5.40></rect><rect x=146.70 y=12.90 width=5.40 height=5.40></rect><rect x=146.70 y=18.30 width=5.40 height=5.40></rect><rect x=146.70 y=23.70 width=5.40 height=5.40></rect><rect x=141.30 y=29.10 width=10.80 height=5.40></rect><rect x=170.10 y=7.50 width=5.40 height=5.40></rect><rect x=164.70 y=12.90 width=16.20 height=5.40></rect><rect x=170.10 y=18.30 width=5.40 height=5.40></rect><rect x=170.10 y=23.70 width=5.40 height=5.40></rect><rect x=170.10 y=29.10 width=5.40 height=5.40></rect><rect x=193.50 y=7.50 width=10.80 height=5.40></rect><rect x=188.10 y=12.90 width=5.40 height=5.40></rect><rect x=204.30 y=12.90 width=5.40 height=5.40></rect><rect x=188.10 y=18.30 width=16.20 height=5.40></rect><rect x=188.10 y=23.70 width=5.40 height=5.40></rect><rect x=193.50 y=29.10 width=10.80 height=5.40></rect><rect x=193.50 y=12.90 width=5.40 height=5.40></rect><rect x=211.50 y=7.50 width=5.40 height=5.40></rect><rect x=222.30 y=7.50 width=10.80 height=5.40></rect><rect x=211.50 y=12.90 width=10.80 height=5.40></rect><rect x=227.70 y=12.90 width=5.40 height=5.40></rect><rect x=211.50 y=18.30 width=5.40 height=5.40></rect><rect x=211.50 y=23.70 width=5.40 height=5.40></rect><rect x=211.50 y=29.10 width=5.40 height=5.40></rect></g><g transform="translate(44.8 0) scale(2.142857)"data-slot=black-glow fill=url(#hero-black-top-glow) stroke=none><rect x=6.30 y=7.50 width=10.80 height=5.40></rect><rect x=0.90 y=12.90 width=5.40 height=5.40></rect><rect x=17.10 y=12.90 width=5.40 height=5.40></rect><rect x=0.90 y=18.30 width=5.40 height=5.40></rect><rect x=17.10 y=18.30 width=5.40 height=5.40></rect><rect x=0.90 y=23.70 width=5.40 height=5.40></rect><rect x=17.10 y=23.70 width=5.40 height=5.40></rect><rect x=6.30 y=29.10 width=10.80 height=5.40></rect><rect x=6.30 y=12.90 width=10.80 height=16.20></rect><rect x=24.30 y=7.50 width=16.20 height=5.40></rect><rect x=24.30 y=12.90 width=5.40 height=5.40></rect><rect x=40.50 y=12.90 width=5.40 height=5.40></rect><rect x=24.30 y=18.30 width=5.40 height=5.40></rect><rect x=40.50 y=18.30 width=5.40 height=5.40></rect><rect x=24.30 y=23.70 width=16.20 height=5.40></rect><rect x=24.30 y=29.10 width=5.40 height=5.40></rect><rect x=24.30 y=34.50 width=5.40 height=5.40></rect><rect x=29.70 y=12.90 width=10.80 height=10.80></rect><rect x=53.10 y=7.50 width=10.80 height=5.40></rect><rect x=47.70 y=12.90 width=5.40 height=5.40></rect><rect x=63.90 y=12.90 width=5.40 height=5.40></rect><rect x=47.70 y=18.30 width=16.20 height=5.40></rect><rect x=47.70 y=23.70 width=5.40 height=5.40></rect><rect x=53.10 y=29.10 width=10.80 height=5.40></rect><rect x=53.10 y=12.90 width=5.40 height=5.40></rect><rect x=71.10 y=7.50 width=5.40 height=5.40></rect><rect x=87.30 y=7.50 width=5.40 height=5.40></rect><rect x=71.10 y=12.90 width=10.80 height=5.40></rect><rect x=87.30 y=12.90 width=5.40 height=5.40></rect><rect x=71.10 y=18.30 width=5.40 height=5.40></rect><rect x=81.90 y=18.30 width=10.80 height=5.40></rect><rect x=71.10 y=23.70 width=5.40 height=5.40></rect><rect x=87.30 y=23.70 width=5.40 height=5.40></rect><rect x=71.10 y=29.10 width=5.40 height=5.40></rect><rect x=87.30 y=29.10 width=5.40 height=5.40></rect><rect x=94.50 y=7.50 width=5.40 height=5.40></rect><rect x=110.70 y=7.50 width=5.40 height=5.40></rect><rect x=94.50 y=12.90 width=5.40 height=5.40></rect><rect x=110.70 y=12.90 width=5.40 height=5.40></rect><rect x=94.50 y=18.30 width=5.40 height=5.40></rect><rect x=110.70 y=18.30 width=5.40 height=5.40></rect><rect x=94.50 y=23.70 width=5.40 height=5.40></rect><rect x=105.30 y=23.70 width=10.80 height=5.40></rect><rect x=99.90 y=29.10 width=10.80 height=5.40></rect><rect x=117.90 y=7.50 width=5.40 height=5.40></rect><rect x=128.70 y=7.50 width=10.80 height=5.40></rect><rect x=117.90 y=12.90 width=10.80 height=5.40></rect><rect x=134.10 y=12.90 width=5.40 height=5.40></rect><rect x=117.90 y=18.30 width=5.40 height=5.40></rect><rect x=117.90 y=23.70 width=5.40 height=5.40></rect><rect x=117.90 y=29.10 width=5.40 height=5.40></rect><rect x=141.30 y=7.50 width=10.80 height=5.40></rect><rect x=146.70 y=12.90 width=5.40 height=5.40></rect><rect x=146.70 y=18.30 width=5.40 height=5.40></rect><rect x=146.70 y=23.70 width=5.40 height=5.40></rect><rect x=141.30 y=29.10 width=10.80 height=5.40></rect><rect x=170.10 y=7.50 width=5.40 height=5.40></rect><rect x=164.70 y=12.90 width=16.20 height=5.40></rect><rect x=170.10 y=18.30 width=5.40 height=5.40></rect><rect x=170.10 y=23.70 width=5.40 height=5.40></rect><rect x=170.10 y=29.10 width=5.40 height=5.40></rect><rect x=193.50 y=7.50 width=10.80 height=5.40></rect><rect x=188.10 y=12.90 width=5.40 height=5.40></rect><rect x=204.30 y=12.90 width=5.40 height=5.40></rect><rect x=188.10 y=18.30 width=16.20 height=5.40></rect><rect x=188.10 y=23.70 width=5.40 height=5.40></rect><rect x=193.50 y=29.10 width=10.80 height=5.40></rect><rect x=193.50 y=12.90 width=5.40 height=5.40></rect><rect x=211.50 y=7.50 width=5.40 height=5.40></rect><rect x=222.30 y=7.50 width=10.80 height=5.40></rect><rect x=211.50 y=12.90 width=10.80 height=5.40></rect><rect x=227.70 y=12.90 width=5.40 height=5.40></rect><rect x=211.50 y=18.30 width=5.40 height=5.40></rect><rect x=211.50 y=23.70 width=5.40 height=5.40></rect><rect x=211.50 y=29.10 width=5.40 height=5.40></rect></g><g transform="translate(44.8 0) scale(2.142857)"data-slot=black-shimmer fill=url(#hero-black-shimmer-gradient) stroke=none mask=url(#shimmer-top-mask) style=mix-blend-mode:overlay><rect x=6.30 y=7.50 width=10.80 height=5.40></rect><rect x=0.90 y=12.90 width=5.40 height=5.40></rect><rect x=17.10 y=12.90 width=5.40 height=5.40></rect><rect x=0.90 y=18.30 width=5.40 height=5.40></rect><rect x=17.10 y=18.30 width=5.40 height=5.40></rect><rect x=0.90 y=23.70 width=5.40 height=5.40></rect><rect x=17.10 y=23.70 width=5.40 height=5.40></rect><rect x=6.30 y=29.10 width=10.80 height=5.40></rect><rect x=6.30 y=12.90 width=10.80 height=16.20></rect><rect x=24.30 y=7.50 width=16.20 height=5.40></rect><rect x=24.30 y=12.90 width=5.40 height=5.40></rect><rect x=40.50 y=12.90 width=5.40 height=5.40></rect><rect x=24.30 y=18.30 width=5.40 height=5.40></rect><rect x=40.50 y=18.30 width=5.40 height=5.40></rect><rect x=24.30 y=23.70 width=16.20 height=5.40></rect><rect x=24.30 y=29.10 width=5.40 height=5.40></rect><rect x=24.30 y=34.50 width=5.40 height=5.40></rect><rect x=29.70 y=12.90 width=10.80 height=10.80></rect><rect x=53.10 y=7.50 width=10.80 height=5.40></rect><rect x=47.70 y=12.90 width=5.40 height=5.40></rect><rect x=63.90 y=12.90 width=5.40 height=5.40></rect><rect x=47.70 y=18.30 width=16.20 height=5.40></rect><rect x=47.70 y=23.70 width=5.40 height=5.40></rect><rect x=53.10 y=29.10 width=10.80 height=5.40></rect><rect x=53.10 y=12.90 width=5.40 height=5.40></rect><rect x=71.10 y=7.50 width=5.40 height=5.40></rect><rect x=87.30 y=7.50 width=5.40 height=5.40></rect><rect x=71.10 y=12.90 width=10.80 height=5.40></rect><rect x=87.30 y=12.90 width=5.40 height=5.40></rect><rect x=71.10 y=18.30 width=5.40 height=5.40></rect><rect x=81.90 y=18.30 width=10.80 height=5.40></rect><rect x=71.10 y=23.70 width=5.40 height=5.40></rect><rect x=87.30 y=23.70 width=5.40 height=5.40></rect><rect x=71.10 y=29.10 width=5.40 height=5.40></rect><rect x=87.30 y=29.10 width=5.40 height=5.40></rect><rect x=94.50 y=7.50 width=5.40 height=5.40></rect><rect x=110.70 y=7.50 width=5.40 height=5.40></rect><rect x=94.50 y=12.90 width=5.40 height=5.40></rect><rect x=110.70 y=12.90 width=5.40 height=5.40></rect><rect x=94.50 y=18.30 width=5.40 height=5.40></rect><rect x=110.70 y=18.30 width=5.40 height=5.40></rect><rect x=94.50 y=23.70 width=5.40 height=5.40></rect><rect x=105.30 y=23.70 width=10.80 height=5.40></rect><rect x=99.90 y=29.10 width=10.80 height=5.40></rect><rect x=117.90 y=7.50 width=5.40 height=5.40></rect><rect x=128.70 y=7.50 width=10.80 height=5.40></rect><rect x=117.90 y=12.90 width=10.80 height=5.40></rect><rect x=134.10 y=12.90 width=5.40 height=5.40></rect><rect x=117.90 y=18.30 width=5.40 height=5.40></rect><rect x=117.90 y=23.70 width=5.40 height=5.40></rect><rect x=117.90 y=29.10 width=5.40 height=5.40></rect><rect x=141.30 y=7.50 width=10.80 height=5.40></rect><rect x=146.70 y=12.90 width=5.40 height=5.40></rect><rect x=146.70 y=18.30 width=5.40 height=5.40></rect><rect x=146.70 y=23.70 width=5.40 height=5.40></rect><rect x=141.30 y=29.10 width=10.80 height=5.40></rect><rect x=170.10 y=7.50 width=5.40 height=5.40></rect><rect x=164.70 y=12.90 width=16.20 height=5.40></rect><rect x=170.10 y=18.30 width=5.40 height=5.40></rect><rect x=170.10 y=23.70 width=5.40 height=5.40></rect><rect x=170.10 y=29.10 width=5.40 height=5.40></rect><rect x=193.50 y=7.50 width=10.80 height=5.40></rect><rect x=188.10 y=12.90 width=5.40 height=5.40></rect><rect x=204.30 y=12.90 width=5.40 height=5.40></rect><rect x=188.10 y=18.30 width=16.20 height=5.40></rect><rect x=188.10 y=23.70 width=5.40 height=5.40></rect><rect x=193.50 y=29.10 width=10.80 height=5.40></rect><rect x=193.50 y=12.90 width=5.40 height=5.40></rect><rect x=211.50 y=7.50 width=5.40 height=5.40></rect><rect x=222.30 y=7.50 width=10.80 height=5.40></rect><rect x=211.50 y=12.90 width=10.80 height=5.40></rect><rect x=227.70 y=12.90 width=5.40 height=5.40></rect><rect x=211.50 y=18.30 width=5.40 height=5.40></rect><rect x=211.50 y=23.70 width=5.40 height=5.40></rect><rect x=211.50 y=29.10 width=5.40 height=5.40></rect></g></svg></div><!$><!/></main><footer data-component=footer><div data-slot=footer-content><span data-slot=anomaly>©<!$><!/> <a href=https://anoma.ly>Anomaly</a></span><a target=_blank><!$><!/> <span data-slot=github-stars>[<!$><!/>]</span></a><a></a><!$><!/><span></span><span></span></div><span data-slot=anomaly-alt>©<!$><!/> <a href=https://anoma.ly>Anomaly`);
function BlackLayout(props) {
  const language = useLanguage();
  const i18n = useI18n();
  const githubData = createAsync(() => github());
  const starCount = createMemo(() => githubData()?.stars ? new Intl.NumberFormat(language.tag(language.locale()), {
    notation: "compact",
    compactDisplay: "short"
  }).format(githubData().stars) : config.github.starsFormatted.compact);
  const [spotlightAnimationState, setSpotlightAnimationState] = createSignal({
    time: 0,
    intensity: 0.5,
    pulseValue: 1
  });
  const svgLightingValues = createMemo(() => {
    const state = spotlightAnimationState();
    const t = state.time;
    const wave1 = Math.sin(t * 1.5) * 0.5 + 0.5;
    const wave2 = Math.sin(t * 2.3 + 1.2) * 0.5 + 0.5;
    const wave3 = Math.sin(t * 0.8 + 2.5) * 0.5 + 0.5;
    const shimmerPos = Math.sin(t * 0.7) * 0.5 + 0.5;
    const glowIntensity = Math.max(state.intensity * state.pulseValue * 0.35, 0.15);
    const fillOpacity = Math.max(0.1 + wave1 * 0.08 * state.pulseValue, 0.12);
    const strokeBrightness = Math.max(55 + wave2 * 25 * state.pulseValue, 60);
    const shimmerIntensity = Math.max(wave3 * 0.15 * state.pulseValue, 0.08);
    return {
      glowIntensity,
      fillOpacity,
      strokeBrightness,
      shimmerPos,
      shimmerIntensity
    };
  });
  const svgLightingStyle = createMemo(() => {
    const values = svgLightingValues();
    return {
      "--hero-black-glow-intensity": values.glowIntensity.toFixed(3),
      "--hero-black-stroke-brightness": `${values.strokeBrightness.toFixed(0)}%`
    };
  });
  const handleAnimationFrame = (state) => {
    setSpotlightAnimationState(state);
  };
  const spotlightConfig = () => defaultConfig;
  return (() => {
    var _el$ = getNextElement(_tmpl$2), _el$49 = _el$.firstChild, [_el$50, _co$7] = getNextMarker(_el$49.nextSibling), _el$51 = _el$50.nextSibling, [_el$52, _co$8] = getNextMarker(_el$51.nextSibling), _el$53 = _el$52.nextSibling, [_el$54, _co$9] = getNextMarker(_el$53.nextSibling), _el$55 = _el$54.nextSibling, [_el$56, _co$0] = getNextMarker(_el$55.nextSibling), _el$57 = _el$56.nextSibling, [_el$58, _co$1] = getNextMarker(_el$57.nextSibling), _el$59 = _el$58.nextSibling, [_el$60, _co$10] = getNextMarker(_el$59.nextSibling), _el$61 = _el$60.nextSibling, [_el$62, _co$11] = getNextMarker(_el$61.nextSibling), _el$63 = _el$62.nextSibling, [_el$64, _co$12] = getNextMarker(_el$63.nextSibling), _el$65 = _el$64.nextSibling, [_el$66, _co$13] = getNextMarker(_el$65.nextSibling), _el$67 = _el$66.nextSibling, [_el$68, _co$14] = getNextMarker(_el$67.nextSibling), _el$69 = _el$68.nextSibling, [_el$70, _co$15] = getNextMarker(_el$69.nextSibling), _el$71 = _el$70.nextSibling, [_el$72, _co$16] = getNextMarker(_el$71.nextSibling), _el$73 = _el$72.nextSibling, [_el$74, _co$17] = getNextMarker(_el$73.nextSibling), _el$2 = _el$74.nextSibling, _el$4 = _el$2.nextSibling, _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, _el$8 = _el$5.nextSibling, _el$9 = _el$8.firstChild, _el$0 = _el$9.firstChild, _el$1 = _el$0.firstChild, _el$10 = _el$1.nextSibling, _el$11 = _el$10.firstChild, _el$12 = _el$10.nextSibling, _el$13 = _el$12.firstChild, _el$14 = _el$13.nextSibling, _el$15 = _el$14.nextSibling, _el$16 = _el$12.nextSibling, _el$17 = _el$16.firstChild, _el$18 = _el$0.nextSibling, _el$19 = _el$18.nextSibling;
    _el$19.nextSibling;
    var _el$21 = _el$8.nextSibling, [_el$22, _co$] = getNextMarker(_el$21.nextSibling), _el$23 = _el$4.nextSibling, _el$24 = _el$23.firstChild, _el$25 = _el$24.firstChild, _el$26 = _el$25.firstChild, _el$28 = _el$26.nextSibling, [_el$29, _co$2] = getNextMarker(_el$28.nextSibling);
    _el$29.nextSibling;
    var _el$30 = _el$25.nextSibling, _el$37 = _el$30.firstChild, [_el$38, _co$4] = getNextMarker(_el$37.nextSibling), _el$31 = _el$38.nextSibling, _el$32 = _el$31.nextSibling, _el$33 = _el$32.firstChild, _el$35 = _el$33.nextSibling, [_el$36, _co$3] = getNextMarker(_el$35.nextSibling);
    _el$36.nextSibling;
    var _el$39 = _el$30.nextSibling, _el$42 = _el$39.nextSibling, [_el$43, _co$5] = getNextMarker(_el$42.nextSibling), _el$40 = _el$43.nextSibling, _el$41 = _el$40.nextSibling, _el$44 = _el$24.nextSibling, _el$45 = _el$44.firstChild, _el$47 = _el$45.nextSibling, [_el$48, _co$6] = getNextMarker(_el$47.nextSibling);
    _el$48.nextSibling;
    insert(_el$, createComponent(Title, {
      get children() {
        return i18n.t("black.meta.title");
      }
    }), _el$50, _co$7);
    insert(_el$, createComponent(Meta, {
      name: "description",
      get content() {
        return i18n.t("black.meta.description");
      }
    }), _el$52, _co$8);
    insert(_el$, createComponent(LocaleLinks, {
      path: "/black"
    }), _el$54, _co$9);
    insert(_el$, createComponent(Meta, {
      property: "og:type",
      content: "website"
    }), _el$56, _co$0);
    insert(_el$, createComponent(Meta, {
      property: "og:url",
      get content() {
        return `${config.baseUrl}${language.route("/black")}`;
      }
    }), _el$58, _co$1);
    insert(_el$, createComponent(Meta, {
      property: "og:title",
      get content() {
        return i18n.t("black.meta.title");
      }
    }), _el$60, _co$10);
    insert(_el$, createComponent(Meta, {
      property: "og:description",
      get content() {
        return i18n.t("black.meta.description");
      }
    }), _el$62, _co$11);
    insert(_el$, createComponent(Meta, {
      property: "og:image",
      content: "/social-share-black.png"
    }), _el$64, _co$12);
    insert(_el$, createComponent(Meta, {
      name: "twitter:card",
      content: "summary_large_image"
    }), _el$66, _co$13);
    insert(_el$, createComponent(Meta, {
      name: "twitter:title",
      get content() {
        return i18n.t("black.meta.title");
      }
    }), _el$68, _co$14);
    insert(_el$, createComponent(Meta, {
      name: "twitter:description",
      get content() {
        return i18n.t("black.meta.description");
      }
    }), _el$70, _co$15);
    insert(_el$, createComponent(Meta, {
      name: "twitter:image",
      content: "/social-share-black.png"
    }), _el$72, _co$16);
    insert(_el$, createComponent(Spotlight, {
      config: spotlightConfig,
      "class": "header-spotlight",
      onAnimationFrame: handleAnimationFrame
    }), _el$74, _co$17);
    insert(_el$2, createComponent(A, {
      get href() {
        return language.route("/");
      },
      "data-component": "header-logo",
      get children() {
        return getNextElement(_tmpl$);
      }
    }));
    insert(_el$6, () => i18n.t("black.hero.title"));
    insert(_el$7, () => i18n.t("black.hero.subtitle"));
    insert(_el$4, () => props.children, _el$22, _co$);
    insert(_el$25, () => (/* @__PURE__ */ new Date()).getFullYear(), _el$29, _co$2);
    insert(_el$30, () => i18n.t("nav.github"), _el$38, _co$4);
    insert(_el$32, starCount, _el$36, _co$3);
    insert(_el$39, () => i18n.t("nav.docs"));
    insert(_el$24, createComponent(LanguagePicker, {
      align: "right"
    }), _el$43, _co$5);
    insert(_el$40, createComponent(A, {
      get href() {
        return language.route("/legal/privacy-policy");
      },
      get children() {
        return i18n.t("legal.privacy");
      }
    }));
    insert(_el$41, createComponent(A, {
      get href() {
        return language.route("/legal/terms-of-service");
      },
      get children() {
        return i18n.t("legal.terms");
      }
    }));
    insert(_el$44, () => (/* @__PURE__ */ new Date()).getFullYear(), _el$48, _co$6);
    createRenderEffect((_p$) => {
      var _v$ = svgLightingStyle(), _v$2 = `hsl(0 0% ${svgLightingValues().strokeBrightness}%)`, _v$3 = Math.max(0, svgLightingValues().shimmerPos - 0.12), _v$4 = svgLightingValues().shimmerPos, _v$5 = `rgba(255, 255, 255, ${svgLightingValues().shimmerIntensity})`, _v$6 = Math.min(1, svgLightingValues().shimmerPos + 0.12), _v$7 = `rgba(255, 255, 255, ${svgLightingValues().glowIntensity})`, _v$8 = svgLightingValues().fillOpacity, _v$9 = config.github.repoUrl, _v$0 = language.route("/docs");
      _p$.e = style(_el$8, _v$, _p$.e);
      _v$2 !== _p$.t && setAttribute(_el$11, "stop-color", _p$.t = _v$2);
      _v$3 !== _p$.a && setAttribute(_el$13, "offset", _p$.a = _v$3);
      _v$4 !== _p$.o && setAttribute(_el$14, "offset", _p$.o = _v$4);
      _v$5 !== _p$.i && setAttribute(_el$14, "stop-color", _p$.i = _v$5);
      _v$6 !== _p$.n && setAttribute(_el$15, "offset", _p$.n = _v$6);
      _v$7 !== _p$.s && setAttribute(_el$17, "stop-color", _p$.s = _v$7);
      _v$8 !== _p$.h && setAttribute(_el$18, "fill-opacity", _p$.h = _v$8);
      _v$9 !== _p$.r && setAttribute(_el$30, "href", _p$.r = _v$9);
      _v$0 !== _p$.d && setAttribute(_el$39, "href", _p$.d = _v$0);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0,
      d: void 0
    });
    return _el$;
  })();
}
export {
  BlackLayout as default
};
