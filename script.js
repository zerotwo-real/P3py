document.addEventListener('DOMContentLoaded', () => {

    const enterScreen = document.getElementById('enter-screen');
    const bgVideo = document.getElementById('bg-video');
    const glassCard = document.querySelector('.glass-card');
    const snowContainer = document.getElementById('snow-container');
    const muteBtn = document.getElementById('mute-btn');
    const iconVolOn = document.getElementById('icon-volume-on');
    const iconVolOff = document.getElementById('icon-volume-off');

    const bioElement = document.querySelector('.bio');
    const bioText = bioElement.getAttribute('data-text');
    
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    const viewCountElement = document.getElementById('view-count');
    const counterNamespace = 'p3py-portfolio-website';
    const counterKey = 'global-visits';
    
    fetch(`https://api.counterapi.dev/v1/${counterNamespace}/${counterKey}/up`)
        .then(response => response.json())
        .then(data => {
            viewCountElement.textContent = data.count;
        })
        .catch(error => {
            console.error(error);
            viewCountElement.textContent = "Welcome"; 
        });

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 150, fill: "forwards" });
    });

    // Make interactive boundaries trigger cursor size shift
    const interactables = document.querySelectorAll('a, button, .icon, .bot-card, #enter-screen, .close-btn, .crypto-pill, .contact-btn');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('cursor-hover'));
    });

    enterScreen.addEventListener('click', () => {
        enterScreen.style.opacity = '0';
        
        setTimeout(() => {
            enterScreen.style.visibility = 'hidden';
            enterScreen.style.display = 'none';
        }, 600);

        setTimeout(() => {
            glassCard.classList.add('show');
            
            let i = 0;
            function typeWriter() {
                if (i < bioText.length) {
                    bioElement.textContent += bioText.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                } else {
                    setTimeout(() => {
                        bioElement.classList.add('done-typing');
                    }, 2000);
                }
            }
            setTimeout(typeWriter, 500);
            
        }, 200);

        bgVideo.muted = false;
        bgVideo.volume = 0.4;
        bgVideo.play().catch(err => console.error(err));
        
        setTimeout(() => {
            muteBtn.classList.add('visible');
        }, 800);
    });

    muteBtn.addEventListener('click', () => {
        bgVideo.muted = !bgVideo.muted;
        
        if (bgVideo.muted) {
            iconVolOn.style.display = 'none';
            iconVolOff.style.display = 'block';
        } else {
            iconVolOn.style.display = 'block';
            iconVolOff.style.display = 'none';
        }
    });

    const maxParticles = 60;
    
    function createSnowflake() {
        if (snowContainer.childElementCount > maxParticles) return;
        
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        const size = Math.random() * 4 + 1.5;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 6 + 6;
        const delay = Math.random() * 2;
        
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${startX}px`;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${delay}s`;
        
        snowContainer.appendChild(snowflake);
        
        setTimeout(() => {
            snowflake.remove();
        }, (duration + delay) * 1000);
    }
    
    setInterval(createSnowflake, 150);

    // Crypto Copy Component
    const cryptoPill = document.querySelector('.crypto-pill');
    if (cryptoPill) {
        cryptoPill.addEventListener('click', () => {
            const address = cryptoPill.getAttribute('data-address');
            const textSpan = cryptoPill.querySelector('.crypto-text');
            
            navigator.clipboard.writeText(address).then(() => {
                const originalText = textSpan.textContent;
                textSpan.textContent = 'Copied!';
                cryptoPill.classList.add('copied');
                
                setTimeout(() => {
                    textSpan.textContent = originalText;
                    cryptoPill.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    }

    // Bot Modal Logic
    const botData = {
        rexx: {
            title: "Rexx — Multi-Purpose Discord Bot",
            description: `Rexx is a custom-built multi-purpose Discord bot developed by p3py, designed to simplify community management and moderation. The bot combines several essential systems into a single, reliable solution, including advanced invite tracking, a premium giveaway system, and a structured ticket support system. Rexx focuses on stability, clear embed-based responses, and efficient moderation tools that help server staff manage and grow their communities effectively.<br><br>The invite system allows servers to accurately track community growth and verify invites based on configurable conditions such as account age or role requirements. Rexx also features a premium giveaway system with live entry tracking and role-based bonus entries. In addition, the ticket system provides a modern support workflow using button-based ticket panels, ticket claiming, and automatic transcripts to ensure organized support handling.`,
            features: [
                "Advanced invite tracking and validation",
                "Premium giveaway system with live entry tracking",
                "Role-based bonus giveaway entries",
                "Button-based ticket support system",
                "Automatic ticket transcripts",
                "Moderation and server utility commands",
                "Embed-based responses for clear user interaction"
            ],
            commands: [
                { category: "Invite System", list: [
                    "<span class='cmd'>invites @user</span> — Displays how many invites a user has generated.",
                    "<span class='cmd'>validinvs @user</span> — Shows the number of valid invites based on server requirements.",
                    "<span class='cmd'>resetinvites @user</span> — Resets the invite count for a specific user."
                ]},
                { category: "Giveaway System", list: [
                    "<span class='cmd'>gcreate &lt;duration&gt; &lt;winners&gt; &lt;prize&gt;</span> — Creates a new giveaway.",
                    "<span class='cmd'>groleentries &lt;role&gt; &lt;entries&gt;</span> — Assigns additional giveaway entries to a specific role."
                ]},
                { category: "Ticket System", list: [
                    "<span class='cmd'>setup ticketpanel</span> — Creates the ticket panel with support buttons.",
                    "<span class='cmd'>ticket claim</span> — Allows staff members to claim a ticket.",
                    "<span class='cmd'>ticket close</span> — Closes an active ticket and generates a transcript."
                ]}
            ]
        },
        nero: {
            title: "Nero — Litecoin Gambling Discord Bot",
            description: `Nero is a cryptocurrency-based Discord gambling bot developed by p3py, designed to provide a seamless betting experience using Litecoin (LTC). The bot integrates automated payment handling, casino-style games, and account management directly within Discord, allowing communities to interact with blockchain-powered gambling systems in a simple and accessible way.<br><br>The project focuses on combining cryptocurrency transactions with interactive gameplay mechanics, enabling users to deposit Litecoin, participate in gambling games, and withdraw winnings through a structured system. Nero uses clear embed-based responses and efficient command handling to create a reliable gambling environment for Discord communities.`,
            features: [
                "Litecoin deposit and withdrawal system",
                "Automated balance management",
                "Multiple casino-style gambling games",
                "Administrative balance management tools",
                "Embed-based user interaction",
                "Designed for stability and reliability in Discord environments"
            ],
            commands: [
                { category: "Account & Balance", list: [
                    "<span class='cmd'>balance</span> — Displays the user’s current LTC balance.",
                    "<span class='cmd'>deposit</span> — Generates a deposit address for adding funds.",
                    "<span class='cmd'>withdraw &lt;amount&gt; &lt;address&gt;</span> — Sends LTC to an external wallet."
                ]},
                { category: "Casino Games", list: [
                    "<span class='cmd'>coinflip &lt;amount&gt;</span> — Bet LTC on a coinflip game.",
                    "<span class='cmd'>dice &lt;amount&gt;</span> — Roll dice to win a multiplier payout.",
                    "<span class='cmd'>crash &lt;amount&gt;</span> — Participate in a multiplier crash-style game."
                ]},
                { category: "Administration", list: [
                    "<span class='cmd'>admin addbalance @user &lt;amount&gt;</span> — Adds balance to a user’s account.",
                    "<span class='cmd'>admin removebalance @user &lt;amount&gt;</span> — Removes balance from a user’s account.",
                    "<span class='cmd'>admin setbalance @user &lt;amount&gt;</span> — Sets a user’s balance manually."
                ]}
            ]
        }
    };

    const botModal = document.getElementById('bot-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.getElementById('close-modal');
    const botCards = document.querySelectorAll('.bot-card');

    botCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const botId = card.getAttribute('data-bot');
            if (botId && botData[botId]) {
                const data = botData[botId];
                
                let html = `<h2>${data.title}</h2>`;
                html += `<p>${data.description}</p>`;
                
                html += `<h3>Core Features</h3><ul>`;
                data.features.forEach(f => {
                    html += `<li>${f}</li>`;
                });
                html += `</ul>`;
                
                html += `<h3>Example Commands</h3>`;
                data.commands.forEach(cat => {
                    html += `<h4>${cat.category}</h4><ul>`;
                    cat.list.forEach(cmd => {
                        html += `<li>${cmd}</li>`;
                    });
                    html += `</ul>`;
                });
                
                modalBody.innerHTML = html;
                
                if(botId === 'nero') {
                    modalBody.classList.add('theme-nero');
                } else {
                    modalBody.classList.remove('theme-nero');
                }

                botModal.classList.add('active');
                
                // Add modal logic state to document root
                document.body.classList.add('modal-open');
                document.documentElement.classList.add('modal-open');

                // Pause video and hide custom cursor styling
                cursorDot.style.opacity = '0';
                cursorOutline.style.opacity = '0';
            }
        });
    });

    closeModalBtn.addEventListener('click', () => {
        botModal.classList.remove('active');
        document.body.classList.remove('modal-open');
        document.documentElement.classList.remove('modal-open');
        cursorDot.style.opacity = '1';
        cursorOutline.style.opacity = '1';
    });

    botModal.addEventListener('click', (e) => {
        if (e.target === botModal) {
            botModal.classList.remove('active');
            document.body.classList.remove('modal-open');
            document.documentElement.classList.remove('modal-open');
            cursorDot.style.opacity = '1';
            cursorOutline.style.opacity = '1';
        }
    });

});
