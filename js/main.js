// Main JavaScript for Creative Perspective Website - DECODE_INTERFACE

document.addEventListener('DOMContentLoaded', function() {
    // Handle artifact card clicks on main page

    // Handle artifact card clicks on main page
    const artifactCards = document.querySelectorAll('.artifact-card');
    
    artifactCards.forEach(card => {
        card.addEventListener('click', function() {
            const artifactId = this.getAttribute('data-artifact');
            setTimeout(() => {
                window.location.href = `artifact${artifactId}.html`;
            }, 300);
        });
    });

    // Handle code tabs on artifact pages
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeContents = document.querySelectorAll('.code-content');

    if (codeTabs.length > 0) {
        codeTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetCode = this.getAttribute('data-code');
                
                // Add decoding animation
                const activeContent = document.querySelector('.code-content.active');
                if (activeContent) {
                    activeContent.style.animation = 'decodeOut 0.3s ease';
                }
                
                // Remove active class from all tabs and contents
                    codeTabs.forEach(t => t.classList.remove('active'));
                    codeContents.forEach(c => c.classList.remove('active'));
                    
                    // Add active class to clicked tab and corresponding content
                    this.classList.add('active');
                    const targetContent = document.querySelector(`.code-content[data-code="${targetCode}"]`);
                    if (targetContent) {
                        targetContent.classList.add('active');
                    }
            });
        });

        // Set first tab as active by default
        if (codeTabs[0]) {
            codeTabs[0].click();
        }
    }

    // Add random glitch effects to text
    setInterval(() => {
        const randomElement = document.querySelector('h1, h2, h3, p');
        if (randomElement && Math.random() > 0.95) {
            glitchText(randomElement);
        }
    }, 3000);

    // Add matrix rain effect
    createMatrixRain();

    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.filter = 'blur(10px)';
            setTimeout(() => {
                this.style.transition = 'all 0.5s ease';
                this.style.opacity = '1';
                this.style.filter = 'blur(0)';
            }, 100);
        });
    });

    });

// Typing effect function
function typeWriter(element, text, speed) {
    let i = 0;
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Glitch effect function
function glitchEffect(element) {
    const originalText = element.textContent;
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    let glitchCount = 0;
    
    const glitchInterval = setInterval(() => {
        if (glitchCount < 5) {
            let glitchedText = '';
            for (let i = 0; i < originalText.length; i++) {
                if (Math.random() > 0.8) {
                    glitchedText += glitchChars.charAt(Math.floor(Math.random() * glitchChars.length));
                } else {
                    glitchedText += originalText.charAt(i);
                }
            }
            element.textContent = glitchedText;
            glitchCount++;
        } else {
            element.textContent = originalText;
            clearInterval(glitchInterval);
        }
    }, 50);
}

// Text glitch function
function glitchText(element) {
    const originalText = element.textContent;
    element.style.transform = 'translateX(2px)';
    element.style.color = '#ff0000';
    
    setTimeout(() => {
        element.style.transform = 'translateX(-2px)';
        element.style.color = '#00ff00';
    }, 100);
    
    setTimeout(() => {
        element.style.transform = 'translateX(0)';
        element.style.color = '#00ff00';
    }, 200);
}

// Matrix rain effect
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = '0.1';
    canvas.style.zIndex = '0';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const matrixArray = matrix.split("");
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff00';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(draw, 35);
}


// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes decodeOut {
        0% { opacity: 1; filter: blur(0); }
        100% { opacity: 0; filter: blur(10px); transform: scale(0.8); }
    }
    
    @keyframes decodeIn {
        0% { opacity: 0; filter: blur(10px); transform: scale(0.8); }
        50% { opacity: 0.5; filter: blur(5px); }
        100% { opacity: 1; filter: blur(0); transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Utility function to load artifact data
function loadArtifactData(artifactId) {
    // This would typically fetch from an API or load from a data file
    const artifactData = {
        1: {
            title: "The Neighborhood Watch",
            type: "Short Story",
            dominant: {
                code: "Dominant Code",
                content: "The author intended this story to highlight community cooperation and safety...",
                perspective: "The author, a community organizer, wanted to showcase how neighborhood watches can reduce crime and build trust."
            },
            negotiated: {
                code: "Negotiated Code", 
                content: "Most readers see this as a balanced view of community safety with some concerns about surveillance...",
                perspective: "Popular interpretation accepts the community benefits while questioning the privacy implications."
            },
            oppositional: {
                code: "Oppositional Code",
                content: "This story actually promotes a culture of suspicion and surveillance that harms community trust...",
                perspective: "Critical reading reveals how neighborhood watch programs can enable racial profiling and social control."
            }
        },
        2: {
            title: "Street Market",
            type: "Photograph",
            dominant: {
                code: "Dominant Code",
                content: "A vibrant celebration of local commerce and cultural diversity...",
                perspective: "The photographer intended to capture the energy and economic vitality of urban markets."
            },
            negotiated: {
                code: "Negotiated Code",
                content: "While showing economic activity, the photo also hints at the challenges of informal economies...",
                perspective: "Viewers appreciate the cultural richness while noting the difficult working conditions."
            },
            oppositional: {
                code: "Oppositional Code", 
                content: "This image romanticizes poverty and obscures the exploitation of informal workers...",
                perspective: "The photograph actually perpetuates stereotypes about urban poverty and exoticizes working class struggles."
            }
        },
        3: {
            title: "Viral Trend",
            type: "Social Media Post",
            dominant: {
                code: "Dominant Code",
                content: "A harmless entertainment trend that brings people together through shared experience...",
                perspective: "The creator intended it as fun, engaging content that spreads joy across social platforms."
            },
            negotiated: {
                code: "Negotiated Code",
                content: "Entertaining but raises questions about digital attention economy and performative participation...",
                perspective: "Most users enjoy it while recognizing the pressure to participate in viral challenges."
            },
            oppositional: {
                code: "Oppositional Code",
                content: "This trend exemplifies how social media manipulates users into generating free content and data...",
                perspective: "Critical analysis reveals how viral trends serve corporate interests by creating engagement metrics."
            }
        },
        4: {
            title: "Community Event",
            type: "News Article",
            dominant: {
                code: "Dominant Code",
                content: "Positive coverage of community building and civic engagement...",
                perspective: "The journalist aimed to highlight successful community initiatives and encourage participation."
            },
            negotiated: {
                code: "Negotiated Code",
                content: "Shows community success but overlooks underlying systemic issues that make such events necessary...",
                perspective: "Readers appreciate the community effort while questioning why basic services aren't provided."
            },
            oppositional: {
                code: "Oppositional Code",
                content: "This article actually distracts from governmental neglect and privatizes public responsibility...",
                perspective: "Critical reading reveals how such coverage normalizes the withdrawal of state support for communities."
            }
        }
    };

    return artifactData[artifactId] || null;
}
