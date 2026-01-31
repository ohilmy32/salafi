"use client";

import { useState, useRef, useEffect } from "react";

// ===========================================
// KEYWORD RULES - Edit these to customize responses
// ===========================================
const keywordRules = [
  {
    keywords: ["husband", "wife", "spouse", "partner", "find someone", "get married", "marriage", "nikah", "looking for"],
    response: "Yes, absolutely! Give Naseeb a shot and find out! 💚\n\nWe've helped plenty of people go from \"still single\" to \"alhamdulillah, found my person.\" No more awkward rishta aunty setups, no more swiping until your thumb falls off. Just real, intentional matches.\n\nYour future spouse might be one conversation away. Just saying! 👀"
  },
  {
    keywords: ["what is naseeb", "what's naseeb", "about naseeb", "tell me about", "what do you do", "who are you"],
    response: "Ahh, where do I begin! 😄\n\nNaseeb is what happens when you're tired of swiping left on 47 people before breakfast and dodging the \"3obalek\" comments at every family gathering.\n\nWe're a private matchmaking app for Muslims who actually want to find their person — not just collect matches like Pokémon cards. No public profiles, no swiping, no games. Just thoughtful introductions when there's a real reason to connect.\n\nThink of us as your helpful friend who actually has good taste. Finally!"
  },
  {
    keywords: ["how does it work", "how it works", "how do i use", "process", "steps", "explain"],
    response: "Okay, here's the tea ☕\n\n1️⃣ You have a chill conversation with Naseeb about your values, faith, lifestyle, and what you're looking for. No boring forms, promise!\n\n2️⃣ We send you a few carefully picked matches — not 500 profiles to doom-scroll through.\n\n3️⃣ Both people have to say \"I'm interested\" before anything happens. No random messages sliding into your inbox!\n\n4️⃣ When it's a yes from both sides, you hop on a real video or phone call. Because real connection > endless texting into the void.\n\nSimple, respectful, and inshAllah... effective! 🤲"
  },
  {
    keywords: ["privacy", "private", "public profile", "who can see", "discreet", "anonymous", "hidden"],
    response: "Your nosy cousin? Can't see you. That random uncle from the masjid? Nope. Your coworker who you definitely don't want knowing your business? Not a chance. 🙈\n\nNaseeb is private by design. No public profiles, no screenshots floating around, no broadcasting to the world that you're looking. Only people we thoughtfully match you with ever see your intro — and nothing moves forward unless you BOTH agree.\n\nYour search stays between you and Allah (and us, but we're very trustworthy 😇)."
  },
  {
    keywords: ["price", "pricing", "cost", "how much", "pay", "fee", "free", "subscription", "premium"],
    response: "Here's the beautiful part — Naseeb is FREE to use! 🎉\n\nYou can sign up, chat with us, get matches, and review intros without paying a single dollar. We only charge a small fee when you and your match BOTH agree to connect on a call.\n\nNo sneaky subscriptions, no \"pay $99 to see who liked you\" nonsense, no premium tiers to be treated like a human being.\n\nWe literally only make money when things go well for you. How's that for aligned incentives? 😎"
  },
  {
    keywords: ["different", "unique", "why naseeb", "other apps", "vs", "compared to", "better", "special"],
    response: "Oh, you want the comparison? Let's go! 😏\n\nOther apps: Swipe until your thumb cramps → match with 200 people → talk to 3 → ghost each other → repeat until you lose hope.\n\nNaseeb: Have a real conversation → get a few quality matches with actual explanations → both say yes → have an actual phone/video call like mature adults.\n\nWe're not trying to keep you on the app forever. We WANT you to leave... with the love of your life, inshAllah. That's the whole point!\n\nBuilt by Muslims. For Muslims. With actual common sense."
  },
  {
    keywords: ["match", "matching", "how are matches", "algorithm", "compatible", "find matches"],
    response: "No algorithms playing games with your heart here! 💚\n\nInstead of throwing 500 profiles at you and hoping something sticks, we send you a small number of carefully selected matches based on what actually matters — your values, faith, lifestyle, and what you're looking for.\n\nAND we tell you exactly why we think you'd be compatible. No guessing, no \"wait, why was I shown this person?\" moments.\n\nQuality over quantity. Always. Your time is precious, habibi!"
  },
  {
    keywords: ["video", "call", "phone", "talk", "conversation", "chat", "message", "text"],
    response: "Real talk: endless texting is where connections go to die. 💀\n\nYou can text someone for 3 months and still have no idea if there's actual chemistry. That's why when both people say yes on Naseeb, we set up a private video or phone call.\n\nActual conversation. Actual vibes. You'll know in 15 minutes what would've taken 15 weeks of \"haha yeah\" texts to figure out.\n\nEfficiency, baby! Your future spouse will thank us. 📞"
  },
  {
    keywords: ["start", "sign up", "get started", "join", "create account", "register", "begin"],
    response: "Ready to find your person? Let's gooo! 🚀\n\nJust download Naseeb and start a conversation with us. No endless forms, no writing an essay about yourself like you're applying to college.\n\nJust chat naturally about your faith, values, and what you're looking for. We'll take it from there!\n\nIt's free, it's private, and who knows — your person might already be waiting. Only one way to find out! 👀"
  },
  {
    keywords: ["feature", "features", "what can", "offer", "include"],
    response: "Ooh, feature drop! Here's what makes Naseeb *chef's kiss*:\n\n🎯 Intentional Matching — Quality over quantity, every intro is deliberate\n🤝 Mutual Consent Only — No one-sided awkwardness, both must agree\n🔒 Private by Design — No public profiles, no broadcasting your business\n📞 Real Conversations — Video/phone calls, because texting is overrated\n💡 Full Transparency — We explain WHY you were matched\n\nBasically, everything other apps should've been doing this whole time! 😉"
  },
  {
    keywords: ["muslim", "islamic", "faith", "religion", "halal", "values"],
    response: "Naseeb is built FOR Muslims, BY Muslims who get it. 🤲\n\nWe know the struggle — dating apps feel weird, traditional setups can be awkward, and the aunties mean well but... you know.\n\nYour faith isn't just a checkbox here. How you practice, what matters to you spiritually — it's all part of the conversation. We match you with people who share what's actually important.\n\nNo performative dating. No public profiles. No compromising on your values. Just sincere, respectful connections. The halal way! ✨"
  },
  {
    keywords: ["safe", "safety", "secure", "trust", "legitimate", "real"],
    response: "Your safety is our top priority — pinky promise! 🤙\n\nNo public profiles means no random people stalking you. No one sees your info unless WE specifically match you with them. And nothing happens unless BOTH people say yes.\n\nNo unsolicited \"hey beautiful\" messages from strangers. No cold outreach. No creepy vibes.\n\nJust carefully matched people who are as serious about this as you are. We got you, fam! 💚"
  },
  {
    keywords: ["help", "support", "contact", "issue", "problem"],
    response: "Uh oh, something wrong? Don't worry, we got you! 🛠️\n\nYou can reach the Naseeb team through the app's support section and an actual human will help you out.\n\nOr if you just want to chat with me about how Naseeb works, I'm literally right here! Ask away — I don't get tired. ☕"
  },
  {
    keywords: ["hi", "hello", "hey", "salam", "assalam", "good morning", "good evening"],
    response: "Wa Alaikum Assalam! 👋\n\nWelcome welcome! I'm your friendly Naseeb assistant, here to answer all your questions. Whether you're curious about how we work, pricing, privacy, or just want to chat — I got you!\n\nSo... what's on your mind? Ready to find your person? 😄"
  },
  {
    keywords: ["swipe", "swiping", "tinder", "hinge", "muzz", "bumble", "dating app"],
    response: "Ahh, the swipe life... 😅\n\nLet me guess: swipe right 100 times, get 5 matches, 2 actually respond, 1 ghosts you, and you're back to square one?\n\nNaseeb said NOPE to all that. No swiping here! We actually look at who you are and send you a few thoughtful matches with explanations of why we think you'd click.\n\nYour thumb will thank us. Your heart might too, inshAllah! 💚"
  },
  {
    keywords: ["aunty", "auntie", "rishta", "parents", "family", "pressure"],
    response: "Tell the aunties and amos to relax — you're on Naseeb now! 😂\n\nNo more \"I know a nice boy/girl for you\" setups with someone's cousin's neighbor's nephew. No more awkward living room meetings with chai and judgment.\n\nNaseeb gives you the intentionality of traditional matchmaking WITHOUT the family group chat drama. Private, dignified, and on YOUR terms.\n\nYou handle your search. They can handle the wedding planning later, inshAllah! 🎉"
  },
  {
    keywords: ["does it work", "success", "worked", "testimonial", "real couples", "actually work"],
    response: "Does it work? Well, we're not in the business of keeping you single forever! 😄\n\nOur whole model only makes money when BOTH people want to connect. So if we weren't good at this, we'd be out of business real quick!\n\nPlenty of people have gone from chatting with us to chatting with their person to... well, you can guess the rest. 💍\n\nWill it work for you? Only one way to find out! Give it a shot!"
  },
  {
    keywords: ["thank", "thanks", "jazak", "appreciate", "helpful"],
    response: "Aww, JazakAllah Khair! You're too kind! 😊\n\nI'm just doing my job here, but honestly — helping people find their person is the best gig ever.\n\nAnything else you want to know? I'm here all day (and night... I don't sleep... I'm a chatbot... that sounded less creepy in my head 😅)."
  },
  {
    keywords: ["bye", "goodbye", "later", "see you", "leaving"],
    response: "Allah Hafiz! Take care! 👋\n\nMay your search be short and your marriage be long and blessed, ameen! 🤲\n\nCome back anytime — I'll be here. Literally always. (Again with the not sleeping thing... 😅)"
  }
];

// Default response when no keywords match
const defaultResponse = "Hmm, I'm not quite sure what you mean! 🤔\n\nBut hey, I'm pretty good at answering questions about:\n\n• What Naseeb is (spoiler: it's awesome)\n• How the whole matching thing works\n• Privacy stuff (we take it seriously!)\n• Pricing (free is our favorite word)\n• How to get started\n\nTry asking about any of those, or rephrase and let's try again! I believe in us. 💚";

// ===========================================
// CHATBOT COMPONENT - iPhone Style
// ===========================================
export default function NaseebChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Assalamu Alaikum! 👋\n\nWelcome to Naseeb! I'm here to answer your questions and maybe help you find the love of your life. No pressure though! 😄\n\nAsk me anything — how it works, pricing, privacy, whatever's on your mind!"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Get current time for status bar
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: false
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Find matching response based on keywords
  const findResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    for (const rule of keywordRules) {
      for (const keyword of rule.keywords) {
        if (lowerMessage.includes(keyword.toLowerCase())) {
          return rule.response;
        }
      }
    }
    return defaultResponse;
  };

  // Handle sending a message
  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setInputValue("");

    // Add user message
    setMessages((prev) => [...prev, { type: "user", text: userMessage }]);

    // Show typing indicator
    setIsTyping(true);

    // Simulate typing delay (1.5-3 seconds for more realistic feel)
    setTimeout(() => {
      const response = findResponse(userMessage);
      setMessages((prev) => [...prev, { type: "bot", text: response }]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1500);
  };

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const styles = {
    // Floating action button
    fab: {
      position: "fixed",
      bottom: "24px",
      right: "24px",
      width: "64px",
      height: "64px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
      border: "none",
      cursor: "pointer",
      boxShadow: "0 4px 24px rgba(249, 115, 22, 0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s ease",
      zIndex: 1000,
    },
    // iPhone frame
    iphoneFrame: {
      position: "fixed",
      bottom: "100px",
      right: "24px",
      width: "375px",
      height: "700px",
      maxHeight: "calc(100vh - 140px)",
      backgroundColor: "#000000",
      borderRadius: "50px",
      padding: "12px",
      boxShadow: "0 25px 80px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.1)",
      zIndex: 999,
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
    },
    // Inner screen
    screen: {
      width: "100%",
      height: "100%",
      backgroundColor: "#1a1a1a",
      borderRadius: "40px",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    },
    // Status bar
    statusBar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 28px 8px 28px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#ffffff",
    },
    // Dynamic Island
    dynamicIsland: {
      width: "120px",
      height: "34px",
      backgroundColor: "#000000",
      borderRadius: "20px",
      margin: "0 auto",
      marginTop: "-4px",
    },
    // Chat header
    chatHeader: {
      display: "flex",
      alignItems: "center",
      padding: "12px 16px",
      borderBottom: "1px solid #2a2a2a",
    },
    avatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginRight: "12px",
      fontSize: "18px",
    },
    headerInfo: {
      flex: 1,
    },
    headerName: {
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: "600",
    },
    headerStatus: {
      color: "#10b981",
      fontSize: "12px",
    },
    // Messages area
    messagesArea: {
      flex: 1,
      overflowY: "auto",
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    // Message bubbles
    botBubble: {
      maxWidth: "85%",
      padding: "12px 16px",
      backgroundColor: "#2a2a2a",
      borderRadius: "20px 20px 20px 4px",
      color: "#ffffff",
      fontSize: "15px",
      lineHeight: "1.4",
      whiteSpace: "pre-wrap",
      alignSelf: "flex-start",
    },
    userBubble: {
      maxWidth: "85%",
      padding: "12px 16px",
      background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
      borderRadius: "20px 20px 4px 20px",
      color: "#ffffff",
      fontSize: "15px",
      lineHeight: "1.4",
      whiteSpace: "pre-wrap",
      alignSelf: "flex-end",
    },
    // Typing indicator
    typingIndicator: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "12px 16px",
      backgroundColor: "#2a2a2a",
      borderRadius: "20px 20px 20px 4px",
      alignSelf: "flex-start",
      maxWidth: "100px",
    },
    typingDot: {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: "#6b7280",
    },
    // Input area
    inputArea: {
      padding: "12px 16px 24px 16px",
      borderTop: "1px solid #2a2a2a",
      display: "flex",
      gap: "8px",
      alignItems: "center",
    },
    input: {
      flex: 1,
      padding: "12px 16px",
      backgroundColor: "#2a2a2a",
      border: "none",
      borderRadius: "24px",
      color: "#ffffff",
      fontSize: "15px",
      outline: "none",
    },
    sendButton: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      border: "none",
      background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "opacity 0.2s",
    },
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={styles.fab}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 6px 32px rgba(249, 115, 22, 0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 24px rgba(249, 115, 22, 0.4)";
        }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* iPhone Frame */}
      {isOpen && (
        <div style={styles.iphoneFrame}>
          <div style={styles.screen}>
            {/* Status Bar */}
            <div style={styles.statusBar}>
              <span>{currentTime}</span>
              <div style={styles.dynamicIsland}></div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                {/* Signal bars */}
                <svg width="18" height="12" viewBox="0 0 18 12" fill="white">
                  <rect x="0" y="8" width="3" height="4" rx="1" />
                  <rect x="5" y="5" width="3" height="7" rx="1" />
                  <rect x="10" y="2" width="3" height="10" rx="1" />
                  <rect x="15" y="0" width="3" height="12" rx="1" opacity="0.3" />
                </svg>
                {/* WiFi */}
                <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
                  <path d="M8 10a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM8 6c2.2 0 4 1.3 4.8 3.2-.4.3-.9.5-1.4.6C10.6 8.7 9.4 8 8 8s-2.6.7-3.4 1.8c-.5-.1-1-.3-1.4-.6C4 7.3 5.8 6 8 6zm0-4c3.5 0 6.4 2 7.8 4.9-.4.4-.9.7-1.4.9C13.2 5.7 10.8 4 8 4S2.8 5.7 1.6 7.8c-.5-.2-1-.5-1.4-.9C1.6 4 4.5 2 8 2z" />
                </svg>
                {/* Battery */}
                <svg width="25" height="12" viewBox="0 0 25 12" fill="white">
                  <rect x="0" y="1" width="21" height="10" rx="2" stroke="white" strokeWidth="1" fill="none" />
                  <rect x="2" y="3" width="16" height="6" rx="1" fill="white" />
                  <path d="M23 4v4a2 2 0 0 0 0-4z" fill="white" opacity="0.4" />
                </svg>
              </div>
            </div>

            {/* Chat Header */}
            <div style={styles.chatHeader}>
              <div style={styles.avatar}>💚</div>
              <div style={styles.headerInfo}>
                <div style={styles.headerName}>Naseeb</div>
                <div style={styles.headerStatus}>● Online</div>
              </div>
            </div>

            {/* Messages Area */}
            <div style={styles.messagesArea}>
              {messages.map((message, index) => (
                <div
                  key={index}
                  style={message.type === "user" ? styles.userBubble : styles.botBubble}
                >
                  {message.text}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div style={styles.typingIndicator}>
                  <div style={{ ...styles.typingDot, animation: "typingBounce 1.4s infinite ease-in-out", animationDelay: "0s" }} />
                  <div style={{ ...styles.typingDot, animation: "typingBounce 1.4s infinite ease-in-out", animationDelay: "0.2s" }} />
                  <div style={{ ...styles.typingDot, animation: "typingBounce 1.4s infinite ease-in-out", animationDelay: "0.4s" }} />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={styles.inputArea}>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message Naseeb..."
                style={styles.input}
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                style={{
                  ...styles.sendButton,
                  opacity: inputValue.trim() ? 1 : 0.4,
                  cursor: inputValue.trim() ? "pointer" : "not-allowed",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" fill="white" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Keyframe Animations */}
      <style>{`
        @keyframes typingBounce {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          30% {
            transform: translateY(-4px);
            opacity: 1;
          }
        }

        /* Custom scrollbar for messages */
        div::-webkit-scrollbar {
          width: 4px;
        }
        div::-webkit-scrollbar-track {
          background: transparent;
        }
        div::-webkit-scrollbar-thumb {
          background: #3a3a3a;
          border-radius: 4px;
        }

        /* Responsive adjustments */
        @media (max-width: 420px) {
          .iphone-frame {
            right: 10px !important;
            width: calc(100vw - 20px) !important;
            bottom: 80px !important;
          }
        }
      `}</style>
    </>
  );
}
