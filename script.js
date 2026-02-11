document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Animations (Fade In)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll('.feature-card, .step, .testimonial-card, .pricing-card');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // --- Premium Effects ---

    // 1. Spotlight Effect for Feature Cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 2. Ripple Effect for Buttons
    // specific selector for .ripple-btn
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.classList.add('ripple-btn'); // Ensure all buttons have the class

        btn.addEventListener('click', function (e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600); // Remove after animation
        });
    });

    // 3. Shooting Stars Integration
    class ShootingStar {
        constructor(containerId, options) {
            this.container = document.getElementById(containerId);
            if (!this.container) return;

            this.options = {
                minSpeed: 10,
                maxSpeed: 30,
                minDelay: 100, // Reduced for visibility
                maxDelay: 2000, // Reduced for visibility
                starColor: '#ff3c31', // Using brand red-orange
                trailColor: '#8b1110', // Using brand tamarillo
                starWidth: 15,
                starHeight: 2,
                ...options
            };

            this.star = null;
            this.svgElement = null;
            console.log(`ShootingStar initialized for ${containerId}`);
            this.init();
        }

        init() {
            this.scheduleNextStar();
        }

        getRandomStartPoint() {
            const side = Math.floor(Math.random() * 4);
            const containerWidth = this.container.offsetWidth;
            const containerHeight = this.container.offsetHeight;

            // Random offset along the side
            const offsetWidth = Math.random() * containerWidth;
            const offsetHeight = Math.random() * containerHeight;

            switch (side) {
                case 0: return { x: offsetWidth, y: -20, angle: 45 }; // Top
                case 1: return { x: containerWidth + 20, y: offsetHeight, angle: 135 }; // Right
                case 2: return { x: offsetWidth, y: containerHeight + 20, angle: 225 }; // Bottom
                case 3: return { x: -20, y: offsetHeight, angle: 315 }; // Left
                default: return { x: 0, y: 0, angle: 45 };
            }
        }

        createStar() {
            const { x, y, angle } = this.getRandomStartPoint();
            // console.log('Creating star', {x, y, angle}); // Debug log
            this.star = {
                id: Date.now(),
                x, y, angle,
                scale: 1,
                speed: Math.random() * (this.options.maxSpeed - this.options.minSpeed) + this.options.minSpeed,
                distance: 0
            };

            this.renderStar();
            this.animate();
        }

        scheduleNextStar() {
            const randomDelay = Math.random() * (this.options.maxDelay - this.options.minDelay) + this.options.minDelay;
            setTimeout(() => this.createStar(), randomDelay);
        }

        renderStar() {
            const ns = "http://www.w3.org/2000/svg";
            this.svgElement = document.createElementNS(ns, "svg");
            this.svgElement.setAttribute("class", "shooting-star-svg");
            this.svgElement.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;overflow:visible;";

            const gradientId = `grad-${this.star.id}`;

            const defs = document.createElementNS(ns, "defs");
            const linearGradient = document.createElementNS(ns, "linearGradient");
            linearGradient.setAttribute("id", gradientId);
            linearGradient.setAttribute("x1", "0%");
            linearGradient.setAttribute("y1", "0%");
            linearGradient.setAttribute("x2", "100%");
            linearGradient.setAttribute("y2", "100%");

            const stop1 = document.createElementNS(ns, "stop");
            stop1.setAttribute("offset", "0%");
            stop1.style.stopColor = this.options.trailColor;
            stop1.style.stopOpacity = "0";

            const stop2 = document.createElementNS(ns, "stop");
            stop2.setAttribute("offset", "100%");
            stop2.style.stopColor = this.options.starColor;
            stop2.style.stopOpacity = "1";

            linearGradient.appendChild(stop1);
            linearGradient.appendChild(stop2);
            defs.appendChild(linearGradient);
            this.svgElement.appendChild(defs);

            const rect = document.createElementNS(ns, "rect");
            rect.setAttribute("fill", `url(#${gradientId})`);
            rect.setAttribute("height", this.options.starHeight);
            this.updateRectAttributes(rect);

            this.svgElement.appendChild(rect);
            this.container.appendChild(this.svgElement);
        }

        updateRectAttributes(rect) {
            if (!this.star) return;
            const width = this.options.starWidth * this.star.scale;
            rect.setAttribute("width", width);
            rect.setAttribute("x", this.star.x);
            rect.setAttribute("y", this.star.y);
            rect.setAttribute("transform",
                `rotate(${this.star.angle}, ${this.star.x + width / 2}, ${this.star.y + this.options.starHeight / 2})`);
        }

        animate() {
            if (!this.star) return;

            const newX = this.star.x + this.star.speed * Math.cos((this.star.angle * Math.PI) / 180);
            const newY = this.star.y + this.star.speed * Math.sin((this.star.angle * Math.PI) / 180);
            const newDistance = this.star.distance + this.star.speed;
            const newScale = 1 + newDistance / 100;

            // Cleanup boundary check (larger than container)
            if (newX < -200 || newX > this.container.offsetWidth + 200 || newY < -200 || newY > this.container.offsetHeight + 200) {
                this.cleanup();
                this.scheduleNextStar();
                return;
            }

            this.star.x = newX;
            this.star.y = newY;
            this.star.distance = newDistance;
            this.star.scale = newScale;

            if (this.svgElement) {
                const rect = this.svgElement.querySelector('rect');
                if (rect) this.updateRectAttributes(rect);
            }

            requestAnimationFrame(() => this.animate());
        }

        cleanup() {
            if (this.svgElement?.parentNode) {
                this.svgElement.parentNode.removeChild(this.svgElement);
            }
            this.star = null;
            this.svgElement = null;
        }
    }

    // Initialize Shooting Stars
    new ShootingStar('shooting-stars-features');
    new ShootingStar('shooting-stars-how-it-works', { minDelay: 1500, maxDelay: 4000 }); // Slightly different timing



    // 4. Typewriter Effect
    function initTypewriter() {
        const typeWriterElement = document.getElementById('typewriter');
        if (!typeWriterElement) return;

        const words = JSON.parse(typeWriterElement.getAttribute('data-words'));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                typeWriterElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                typeWriterElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 1000);
    }
    initTypewriter();

    // 5. Flickering Grid Effect (Footer)
    class FlickeringGrid {
        constructor(canvas, options = {}) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.options = {
                squareSize: 3,
                gridGap: 3,
                flickerChance: 0.15,
                color: 'rgba(107, 114, 128, 1)', // gray-500
                maxOpacity: 0.25,
                ...options
            };
            this.squares = null;
            this.cols = 0;
            this.rows = 0;
            this.dpr = window.devicePixelRatio || 1;
            this.isInView = false;
            this.lastTime = 0;
            this.animationId = null;
            this.init();
        }

        init() {
            this.setupCanvas();
            this.setupObserver();
            window.addEventListener('resize', () => this.setupCanvas());
        }

        setupCanvas() {
            const container = this.canvas.parentElement;
            const width = container.clientWidth;
            const height = container.clientHeight;

            this.canvas.width = width * this.dpr;
            this.canvas.height = height * this.dpr;
            this.canvas.style.width = `${width}px`;
            this.canvas.style.height = `${height}px`;

            const { squareSize, gridGap, maxOpacity } = this.options;
            this.cols = Math.ceil(width / (squareSize + gridGap));
            this.rows = Math.ceil(height / (squareSize + gridGap));

            this.squares = new Float32Array(this.cols * this.rows);
            for (let i = 0; i < this.squares.length; i++) {
                this.squares[i] = Math.random() * maxOpacity;
            }
        }

        setupObserver() {
            const observer = new IntersectionObserver(([entry]) => {
                this.isInView = entry.isIntersecting;
                if (this.isInView && !this.animationId) {
                    this.lastTime = performance.now();
                    this.animate();
                }
            }, { threshold: 0 });
            observer.observe(this.canvas);
        }

        updateSquares(deltaTime) {
            const { flickerChance, maxOpacity } = this.options;
            for (let i = 0; i < this.squares.length; i++) {
                if (Math.random() < flickerChance * deltaTime) {
                    this.squares[i] = Math.random() * maxOpacity;
                }
            }
        }

        draw() {
            const { squareSize, gridGap, color } = this.options;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            for (let i = 0; i < this.cols; i++) {
                for (let j = 0; j < this.rows; j++) {
                    const x = i * (squareSize + gridGap) * this.dpr;
                    const y = j * (squareSize + gridGap) * this.dpr;
                    const sw = squareSize * this.dpr;
                    const sh = squareSize * this.dpr;
                    const opacity = this.squares[i * this.rows + j];

                    this.ctx.fillStyle = color.replace('1)', `${opacity})`);
                    this.ctx.fillRect(x, y, sw, sh);
                }
            }
        }

        animate(time = performance.now()) {
            if (!this.isInView) {
                this.animationId = null;
                return;
            }
            const deltaTime = (time - this.lastTime) / 1000;
            this.lastTime = time;
            this.updateSquares(deltaTime);
            this.draw();
            this.animationId = requestAnimationFrame((t) => this.animate(t));
        }
    }
    const footerCanvas = document.getElementById('flickering-grid');
    if (footerCanvas) new FlickeringGrid(footerCanvas);


    // 6. Background Beams (How It Works)
    function initBackgroundBeams() {
        const beamContainers = document.querySelectorAll('.floating-paths-container');
        if (beamContainers.length === 0) return;

        const paths = [
            "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875",
            "M-373 -197C-373 -197 -305 208 159 335C623 462 691 867 691 867",
            "M-366 -205C-366 -205 -298 200 166 327C630 454 698 859 698 859",
            "M-359 -213C-359 -213 -291 192 173 319C637 446 705 851 705 851",
            "M-352 -221C-352 -221 -284 184 180 311C644 438 712 843 712 843",
            "M-345 -229C-345 -229 -277 176 187 303C651 430 719 835 719 835",
            "M-338 -237C-338 -237 -270 168 194 295C658 422 726 827 726 827",
            "M-331 -245C-331 -245 -263 160 201 287C665 414 733 819 733 819",
            "M-324 -253C-324 -253 -256 152 208 279C672 406 740 811 740 811",
            "M-317 -261C-317 -261 -249 144 215 271C679 398 747 803 747 803",
            "M-310 -269C-310 -269 -242 136 222 263C686 390 754 795 754 795",
            "M-303 -277C-303 -277 -235 128 229 255C693 382 761 787 761 787",
            "M-296 -285C-296 -285 -228 120 236 247C700 374 768 779 768 779",
            "M-289 -293C-289 -293 -221 112 243 239C707 366 775 771 775 771",
            "M-282 -301C-282 -301 -214 104 250 231C714 358 782 763 782 763",
            "M-275 -309C-275 -309 -207 96 257 223C721 350 789 755 789 755",
            "M-268 -317C-268 -317 -200 88 264 215C728 342 796 747 796 747",
            "M-261 -325C-261 -325 -193 80 271 207C735 334 803 739 803 739",
            "M-254 -333C-254 -333 -186 72 278 199C742 326 810 731 810 731",
            "M-247 -341C-247 -341 -179 64 285 191C749 318 817 723 817 723",
            "M-240 -349C-240 -349 -172 56 292 183C756 310 824 715 824 715",
            "M-233 -357C-233 -357 -165 48 299 175C763 302 831 707 831 707",
            "M-226 -365C-226 -365 -158 40 306 167C770 294 838 699 838 699",
            "M-219 -373C-219 -373 -151 32 313 159C777 286 845 691 845 691",
            "M-212 -381C-212 -381 -144 24 320 151C784 278 852 683 852 683",
            "M-205 -389C-205 -389 -137 16 327 143C791 270 859 675 859 675",
            "M-198 -397C-198 -397 -130 8 334 135C798 262 866 667 866 667",
            "M-191 -405C-191 -405 -123 0 341 127C805 254 873 659 873 659",
            "M-184 -413C-184 -413 -116 -8 348 119C812 246 880 651 880 651",
            "M-177 -421C-177 -421 -109 -16 355 111C819 238 887 643 887 643",
            "M-170 -429C-170 -429 -102 -24 362 103C826 230 894 635 894 635",
            "M-163 -437C-163 -437 -95 -32 369 95C833 222 901 627 901 627",
            "M-156 -445C-156 -445 -88 -40 376 87C840 214 908 619 908 619",
            "M-149 -453C-149 -453 -81 -48 383 79C847 206 915 611 915 611",
            "M-142 -461C-142 -461 -74 -56 390 71C854 198 922 603 922 603",
        ];

        const createBeamsSvg = () => {
            const svgNS = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(svgNS, "svg");
            svg.setAttribute("width", "100%");
            svg.setAttribute("height", "100%");
            svg.setAttribute("viewBox", "0 0 696 316");
            svg.setAttribute("preserveAspectRatio", "none");
            svg.style.cssText = "position:absolute;inset:0;pointer-events:none;";

            const defs = document.createElementNS(svgNS, "defs");
            svg.appendChild(defs);

            paths.forEach((d) => {
                const id = `beam-grad-${Math.random().toString(36).substr(2, 9)}`;
                const linearGradient = document.createElementNS(svgNS, "linearGradient");
                linearGradient.setAttribute("id", id);
                linearGradient.setAttribute("gradientUnits", "userSpaceOnUse");
                linearGradient.setAttribute("x1", "0%");
                linearGradient.setAttribute("y1", "0%");
                linearGradient.setAttribute("x2", "0%");
                linearGradient.setAttribute("y2", "0%");

                const animateX1 = document.createElementNS(svgNS, "animate");
                animateX1.setAttribute("attributeName", "x1");
                animateX1.setAttribute("values", "0%;100%");
                animateX1.setAttribute("dur", `${Math.random() * 10 + 10}s`);
                animateX1.setAttribute("repeatCount", "indefinite");
                linearGradient.appendChild(animateX1);

                const animateX2 = document.createElementNS(svgNS, "animate");
                animateX2.setAttribute("attributeName", "x2");
                animateX2.setAttribute("values", "0%;95%");
                animateX2.setAttribute("dur", `${Math.random() * 10 + 10}s`);
                animateX2.setAttribute("repeatCount", "indefinite");
                linearGradient.appendChild(animateX2);

                const stop1 = document.createElementNS(svgNS, "stop");
                stop1.setAttribute("stop-color", "#18CCFC");
                stop1.setAttribute("stop-opacity", "0");
                linearGradient.appendChild(stop1);

                const stop2 = document.createElementNS(svgNS, "stop");
                stop2.setAttribute("stop-color", "#18CCFC");
                stop2.setAttribute("offset", "0.5");
                linearGradient.appendChild(stop2);

                const stop3 = document.createElementNS(svgNS, "stop");
                stop3.setAttribute("stop-color", "#AE48FF");
                stop3.setAttribute("offset", "1");
                stop3.setAttribute("stop-opacity", "0");
                linearGradient.appendChild(stop3);

                defs.appendChild(linearGradient);

                const path = document.createElementNS(svgNS, "path");
                path.setAttribute("d", d);
                path.setAttribute("stroke", `url(#${id})`);
                path.setAttribute("stroke-width", "0.5");
                path.setAttribute("stroke-opacity", "0.4");
                path.setAttribute("fill", "none");
                svg.appendChild(path);
            });
            return svg;
        };

        beamContainers.forEach(container => {
            container.innerHTML = '';
            container.appendChild(createBeamsSvg());
        });
    }
    initBackgroundBeams();

    // 7. WebGL Shaders (Pricing & Testimonials)
    function initShader(canvasId, fragmentShaderSource) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return null;
        const gl = canvas.getContext('webgl');
        if (!gl) return null;

        const resizeCanvas = () => {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
            gl.viewport(0, 0, canvas.width, canvas.height);
        };
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const vsSource = 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}';
        const createShader = (type, src) => {
            const s = gl.createShader(type);
            gl.shaderSource(s, src);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
            return s;
        };

        const program = gl.createProgram();
        const vs = createShader(gl.VERTEX_SHADER, vsSource);
        const fs = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
        if (!vs || !fs) return null;

        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

        const aPos = gl.getAttribLocation(program, 'p');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        const tLoc = gl.getUniformLocation(program, 'iTime');
        const rLoc = gl.getUniformLocation(program, 'iResolution');
        const start = Date.now();

        const renderLoop = () => {
            gl.uniform1f(tLoc, (Date.now() - start) * 0.001);
            gl.uniform2f(rLoc, canvas.width, canvas.height);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            requestAnimationFrame(renderLoop);
        };
        renderLoop();
    }

    const pricingShader = `
        precision highp float;
        uniform float iTime;
        uniform vec2 iResolution;
        mat2 rotate2d(float angle){ float c=cos(angle),s=sin(angle); return mat2(c,-s,s,c); }
        float variation(vec2 v1,vec2 v2,float strength,float speed){ return sin(dot(normalize(v1),normalize(v2))*strength+iTime*speed)/100.0; }
        vec3 paintCircle(vec2 uv,vec2 center,float rad,float width){
            vec2 diff = center-uv; float len = length(diff);
            len += variation(diff,vec2(0.,1.),5.,2.); len -= variation(diff,vec2(1.,0.),5.,2.);
            float circle = smoothstep(rad-width,rad,len)-smoothstep(rad,rad+width,len);
            return vec3(circle);
        }
        void main(){
            vec2 uv = gl_FragCoord.xy/iResolution.xy;
            uv.x *= 1.5; uv.x -= 0.25;
            float mask = 0.0; float radius = .35; vec2 center = vec2(.5);
            mask += paintCircle(uv,center,radius,.035).r;
            mask += paintCircle(uv,center,radius-.018,.01).r;
            mask += paintCircle(uv,center,radius+.018,.005).r;
            vec2 v = rotate2d(iTime) * uv;
            vec3 foregroundColor = vec3(v.x, v.y, .7 - v.y * v.x);
            vec3 uBackgroundColor = vec3(0.08, 0.1, 0.16);
            vec3 color = mix(uBackgroundColor, foregroundColor, mask);
            color = mix(color, vec3(1.), paintCircle(uv,center,radius,.003).r);
            gl_FragColor = vec4(color, 1.);
        }
    `;

    const auroraShader = `
        precision highp float;
        uniform float iTime;
        uniform vec2 iResolution;
        float rand(vec2 n) { return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453); }
        float noise(vec2 p) {
            vec2 ip = floor(p); vec2 u = fract(p); u = u*u*(3.0-2.0*u);
            float res = mix(mix(rand(ip), rand(ip+vec2(1.0,0.0)), u.x), mix(rand(ip+vec2(0.0,1.0)), rand(ip+vec2(1.0,1.0)), u.x), u.y);
            return res*res;
        }
        float fbm(vec2 x) {
            float v = 0.0; float a = 0.3; vec2 shift = vec2(100); mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
            for (int i = 0; i < 3; ++i) { v += a * noise(x); x = rot * x * 2.0 + shift; a *= 0.4; }
            return v;
        }
        void main() {
            vec2 shake = vec2(sin(iTime * 1.2) * 0.005, cos(iTime * 2.1) * 0.005);
            vec2 p = ((gl_FragCoord.xy + shake * iResolution.xy) - iResolution.xy * 0.5) / iResolution.y * mat2(6.0, -4.0, 4.0, 6.0);
            vec2 v; vec4 o = vec4(0.0);
            float f = 2.0 + fbm(p + vec2(iTime * 5.0, 0.0)) * 0.5;
            for (float i = 0.0; i < 20.0; i++) {
                v = p + cos(i * i + (iTime + p.x * 0.08) * 0.025 + i * vec2(13.0, 11.0)) * 3.5 + vec2(sin(iTime * 3.0 + i) * 0.003, cos(iTime * 3.5 - i) * 0.003);
                float tailNoise = fbm(v + vec2(iTime * 0.5, i)) * 0.3 * (1.0 - (i / 20.0));
                vec4 auroraColors = vec4(0.1 + 0.3 * sin(i * 0.2 + iTime * 0.4), 0.3 + 0.5 * cos(i * 0.3 + iTime * 0.5), 0.7 + 0.3 * sin(i * 0.4 + iTime * 0.3), 1.0);
                vec4 currentContribution = auroraColors * exp(sin(i * i + iTime * 0.8)) / length(max(v, vec2(v.x * f * 0.015, v.y * 1.5)));
                o += currentContribution * (1.0 + tailNoise * 0.8) * (smoothstep(0.0, 1.0, i / 20.0) * 0.6);
            }
            vec4 bg = vec4(0.08, 0.1, 0.16, 1.0);
            gl_FragColor = bg + (o * 1.5 * 0.3);
        }
    `;

    initShader('pricing-canvas', pricingShader);
    initShader('testimonials-canvas', auroraShader);

});
