import { useState, useEffect } from "react";

const QUESTIONS = [
  { id: 1, question: "You're launching something new. What's your first instinct?", options: [
    { text: "Control the narrative — nobody sees it until it's undeniable", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "Share the process — let people watch it come together", scores: { A: 0, Re: 0, Ro: 3 } },
    { text: "Find your people — get it in front of the community that'll get it immediately", scores: { A: 0, Re: 3, Ro: 0 } },
  ]},
  { id: 2, question: "Someone says your brand is \"too expensive\" or \"too niche.\" Your reaction?", options: [
    { text: "Good. That means the positioning is working.", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "That means I haven't told the story well enough yet.", scores: { A: 0, Re: 0, Ro: 3 } },
    { text: "I need to understand who's saying that — it might mean I'm talking to the wrong room.", scores: { A: 0, Re: 3, Ro: 0 } },
  ]},
  { id: 3, question: "What makes people come back to you?", options: [
    { text: "They want to be associated with what I represent", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "They feel like I understand their world better than anyone else", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "They believe in what I'm building and want to see it win", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 4, question: "Your growth feels stuck. What's most likely the problem?", options: [
    { text: "I've been too accessible — I need to create more distance", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "I've been too broad — I need to go deeper into my specific world", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "I've been too focused on the mission — I need to show what winning actually looks like", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 5, question: "Pick the pricing philosophy that feels most natural:", options: [
    { text: "Price high, serve few, never discount", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "Price for the segment — not cheap, but accessible to the right crowd", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "Price reflects the mission — people should feel like they're funding something that matters", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 6, question: "What kind of content do you naturally create?", options: [
    { text: "Curated, polished, minimal — every post is intentional", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "Culturally tuned — I'm riffing on what my world is already talking about", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "Behind the scenes — real updates, real numbers, real stakes", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 7, question: "A major brand wants to collaborate but they'd water down your positioning. You:", options: [
    { text: "Walk away. Protecting the brand is non-negotiable.", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "Negotiate. There's a version of this that works for my audience.", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "Ask my community. If they're not into it, I'm not into it.", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 8, question: "What's the strongest thing you bring to a room?", options: [
    { text: "Taste. I see what most people miss.", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "Fluency. I speak the language of the people I serve.", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "Conviction. People can feel that I believe in this.", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 9, question: "Your audience should feel like:", options: [
    { text: "They discovered something most people will never have access to", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "They finally found someone who gets their specific experience", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "They're part of something bigger than themselves", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 10, question: "Which risk keeps you up at night?", options: [
    { text: "Becoming common. Losing the thing that makes this special.", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "Becoming irrelevant. Losing touch with the culture I serve.", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "Losing momentum. Running out of energy or belief before this thing breaks through.", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 11, question: "How do you think about competition?", options: [
    { text: "I don't. If I'm doing this right, there's no comparison.", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "I study the landscape — who's winning inside my segment and why.", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "The real competition is apathy. My job is to make people care.", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
  { id: 12, question: "Five years from now, success looks like:", options: [
    { text: "The definitive name in my space. Undisputed.", scores: { A: 3, Re: 0, Ro: 0 } },
    { text: "The brand that an entire culture claims as their own.", scores: { A: 0, Re: 3, Ro: 0 } },
    { text: "The brand that proved it could be done differently — and inspired others to try.", scores: { A: 0, Re: 0, Ro: 3 } },
  ]},
];

const ARCHETYPES = {
  "A-dominant": {
    name: "The Vanguard",
    tagline: "You build things people aspire toward. That's your edge — and your ceiling.",
    dominant: "Aspirational",
    dominantDesc: "You lead with taste, standards, and controlled access. People don't just like what you make — they want to be associated with it. You instinctively protect quality over reach.",
    gap: "Relatability",
    gapDesc: "Your biggest risk is building something people admire from a distance but never feel invited into. The gap between aspiration and connection is where brands become museums — respected, visited, but not lived in.",
    firstMove: "Find one way to let people behind the curtain without lowering the ceiling. Not accessibility for its own sake — strategic intimacy. Beyoncé does this with exactly-timed vulnerability. Hermès does it with craftsmanship stories. Show the human cost of the standard you hold.",
    examples: {
      All: ["Beyoncé", "Hermès", "Ferrari", "Erewhon", "Rick Owens"],
      Music: ["Beyoncé", "Frank Ocean", "Sade", "FKA twigs"],
      Tech: ["Apple", "Nothing Phone", "Figma", "Linear"],
      Fashion: ["Hermès", "Rick Owens", "Bottega Veneta", "The Row"],
      Food: ["Erewhon", "Noma", "Eleven Madison Park", "Aesop"],
      Sports: ["Jordan Brand", "Roger Federer", "Ferrari F1", "Augusta National"],
    },
    accent: "#B8860B",
    accentLight: "rgba(184, 134, 11, 0.08)",
    accentMid: "rgba(184, 134, 11, 0.15)",
  },
  "Re-dominant": {
    name: "The Frequency",
    tagline: "Your people see themselves in you. That's rare — and it's not enough.",
    dominant: "Relatable",
    dominantDesc: "You have deep cultural fluency inside a defined world. You speak the language, you know the references, you mirror your audience's identity back to them in a way that feels like recognition, not performance.",
    gap: "Aspiration",
    gapDesc: "Your biggest risk is being loved but not elevated. When everyone feels like you're \"one of us,\" nobody feels like you're ahead of them. Relatability without aspiration creates community but not premium value.",
    firstMove: "Create deliberate distance. Raise your price, slow your output, or take a visible stance that not everyone in your segment agrees with. Tyler the Creator did this — Golf Wang was relatable to skate/hip-hop culture, but Odd Future's contrarianism made it aspirational. Be of the culture but slightly ahead of it.",
    examples: {
      All: ["Glossier", "Trader Joe's", "Tyler the Creator", "Duolingo", "Issa Rae"],
      Music: ["Tyler the Creator", "SZA", "Bad Bunny", "Megan Thee Stallion"],
      Tech: ["Duolingo", "Notion", "Discord", "Spotify Wrapped"],
      Fashion: ["Glossier", "Golf Wang", "Aimé Leon Dore", "New Balance 550 era"],
      Food: ["Trader Joe's", "Sweetgreen", "Fly By Jing", "Diaspora Co."],
      Sports: ["Steph Curry (relatable era)", "Naomi Osaka", "Sue Bird", "Megan Rapinoe"],
    },
    accent: "#2563EB",
    accentLight: "rgba(37, 99, 235, 0.07)",
    accentMid: "rgba(37, 99, 235, 0.14)",
  },
  "Ro-dominant": {
    name: "The Underwriter",
    tagline: "People believe in your mission. Now make them believe in your outcome.",
    dominant: "Root-for",
    dominantDesc: "You lead with narrative, stakes, and transparency. People invest emotionally in you because they can see the fight, the obstacle, the reason this matters. Supporting you feels like it means something.",
    gap: "Aspiration",
    gapDesc: "Your biggest risk is getting stuck in the origin story. The underdog narrative has a shelf life — if you never graduate from \"scrappy and fighting\" to \"winning and undeniable,\" people's emotional investment fades into pity or fatigue.",
    firstMove: "Show the scoreboard, not just the struggle. Share wins with the same transparency you share challenges. Let people see that their support is producing results. Patagonia evolved from \"small company fighting for the environment\" to \"the standard for what a responsible company looks like.\" Graduate the narrative.",
    examples: {
      All: ["Patagonia", "Chance the Rapper", "Warby Parker", "Ben & Jerry's"],
      Music: ["Chance the Rapper", "Macklemore (early)", "Nipsey Hussle", "Noname"],
      Tech: ["Signal", "Wikipedia", "Kickstarter", "Notion (early)"],
      Fashion: ["Patagonia", "Allbirds (origin era)", "Telfar", "Pyer Moss"],
      Food: ["Ben & Jerry's", "Sweetgreen (mission era)", "Oatly", "Who Gives a Crap"],
      Sports: ["Leicester City 2016", "Caitlin Clark", "Victor Wembanyama (debut)", "Ted Lasso effect"],
    },
    accent: "#16A34A",
    accentLight: "rgba(22, 163, 74, 0.07)",
    accentMid: "rgba(22, 163, 74, 0.14)",
  },
  "A-Re-balanced": {
    name: "The Tastemaker",
    tagline: "You're aspirational and fluent. Now give people a reason to fight for you.",
    dominant: "Aspirational + Relatable",
    dominantDesc: "You combine elevated taste with cultural fluency. People respect your standard AND feel like you speak their language. That's a powerful combination — it's how brands command premium prices inside specific communities.",
    gap: "Rootability",
    gapDesc: "People admire you and feel connected to you, but they don't feel invested in your outcome. There's no narrative tension, no visible stakes. You're polished to the point of seeming inevitable, which means nobody feels like their support matters.",
    firstMove: "Introduce stakes. Let people see what you're building toward and what's at risk. This isn't about being vulnerable for the sake of it — it's about giving your audience a reason to actively champion you, not just passively consume you.",
    examples: {
      All: ["Apple (peak era)", "Supreme", "A24", "Virgil Abloh", "Solange"],
      Music: ["Solange", "Pharrell", "Steve Lacy", "Daniel Caesar"],
      Tech: ["Apple", "Arc Browser", "Teenage Engineering", "Ableton"],
      Fashion: ["Supreme", "Virgil Abloh / Off-White", "Salehe Bembury", "Jacquemus"],
      Food: ["Momofuku", "Ghia", "Blue Bottle Coffee", "Graza olive oil"],
      Sports: ["Serena Williams", "Lewis Hamilton", "Pelé legacy brand", "Kobe (Mamba era)"],
    },
    accent: "#7C3AED",
    accentLight: "rgba(124, 58, 237, 0.07)",
    accentMid: "rgba(124, 58, 237, 0.14)",
  },
  "A-Ro-balanced": {
    name: "The Contender",
    tagline: "You aim high and people root for you. Now let them in.",
    dominant: "Aspirational + Root-for",
    dominantDesc: "You hold a high standard and people want to see you win. There's tension in your brand — ambition meeting resistance — and audiences are drawn to that narrative. You're the one they expect to break through.",
    gap: "Relatability",
    gapDesc: "People look up to you and root for you, but they don't see themselves in you. You can feel distant even when you're transparent. The gap is recognition — your audience needs to feel like your win is also somehow their win.",
    firstMove: "Find the universal inside the specific. Your story is yours, but the lesson in it belongs to everyone in your segment. Make the audience the co-protagonist, not just the spectator.",
    examples: {
      All: ["Early Tesla", "Steph Curry", "Heron Preston", "Salehe Bembury"],
      Music: ["Kendrick Lamar", "J. Cole", "Rosalía", "Burna Boy"],
      Tech: ["Tesla (early)", "SpaceX", "Stripe", "Rivian"],
      Fashion: ["Heron Preston", "Marine Serre", "Grace Wales Bonner", "Kerby Jean-Raymond"],
      Food: ["Momofuku (early)", "Ramen by Ra", "Mission Chinese Food", "JuneBaby"],
      Sports: ["Steph Curry", "Giannis Antetokounmpo", "Azzi Fudd", "Paige Bueckers"],
    },
    accent: "#D97706",
    accentLight: "rgba(217, 119, 6, 0.07)",
    accentMid: "rgba(217, 119, 6, 0.14)",
  },
  "Re-Ro-balanced": {
    name: "The Movement",
    tagline: "You have community and belief. Now build the thing that's undeniably excellent.",
    dominant: "Relatable + Root-for",
    dominantDesc: "People see themselves in you AND they believe in your mission. That's the foundation of a movement — shared identity plus shared cause. Your audience doesn't just follow you, they advocate for you.",
    gap: "Aspiration",
    gapDesc: "Everyone loves you. Nobody's intimidated by you. That means you can build community but you'll struggle to command premium positioning or be seen as the definitive best. Love without aspiration caps your ceiling.",
    firstMove: "Make something so good it forces respect from people outside your community. The product, the content, the experience — something has to be objectively excellent, not just beloved. Move from \"I love them\" to \"I love them AND they're the best at this.\"",
    examples: {
      All: ["Ben & Jerry's", "Bombas", "early Glossier", "NPR"],
      Music: ["BTS (ARMY era)", "Lizzo", "H.E.R.", "Cardi B"],
      Tech: ["Wikipedia", "Craigslist", "Letterboxd", "Are.na"],
      Fashion: ["Bombas", "Toms (origin era)", "Girlfriend Collective", "Everlane (early)"],
      Food: ["Oatly", "Chipotle (integrity era)", "Daily Harvest", "Sweetgreen"],
      Sports: ["USWNT", "Megan Rapinoe", "Ted Lasso effect", "grassroots soccer clubs"],
    },
    accent: "#0891B2",
    accentLight: "rgba(8, 145, 178, 0.07)",
    accentMid: "rgba(8, 145, 178, 0.14)",
  },
  "balanced": {
    name: "The Standard",
    tagline: "You're balanced across all three signals. That's rare — and it's a trap if you stay there.",
    dominant: "Balanced",
    dominantDesc: "You score relatively evenly across aspiration, relatability, and rootability. People respect you, relate to you, and root for you. That's an unusually strong foundation — most brands are lopsided.",
    gap: "Dominance",
    gapDesc: "Your risk is being good at everything and famous for nothing. Balance can mean you haven't committed hard enough to any single signal. The brands that break through are known for one thing — the other two support it but don't compete with it.",
    firstMove: "Pick your lead signal and turn the volume up on it. Look at which of the three feels most natural, most energizing, most defensible for you — and make that the thing you're known for. Let the other two be supporting acts.",
    examples: {
      All: ["Nike", "Rihanna/Fenty", "Spotify"],
      Music: ["Rihanna", "Drake", "Adele", "Jay-Z"],
      Tech: ["Spotify", "Nike (digital)", "Canva", "Shopify"],
      Fashion: ["Nike", "Fenty", "Adidas Originals", "Levi's"],
      Food: ["Chipotle", "Whole Foods", "Shake Shack", "Nespresso"],
      Sports: ["Nike", "LeBron James", "Serena Williams", "David Beckham"],
    },
    accent: "#DC2626",
    accentLight: "rgba(220, 38, 38, 0.07)",
    accentMid: "rgba(220, 38, 38, 0.14)",
  },
};

function getArchetype(scores) {
  const { A, Re, Ro } = scores;
  const total = A + Re + Ro;
  const pA = A / total, pRe = Re / total, pRo = Ro / total;
  if (pA >= 0.42) return "A-dominant";
  if (pRe >= 0.42) return "Re-dominant";
  if (pRo >= 0.42) return "Ro-dominant";
  if (pA >= 0.28 && pRe >= 0.28 && pRo >= 0.28) return "balanced";
  if (pA >= 0.30 && pRe >= 0.30) return "A-Re-balanced";
  if (pA >= 0.30 && pRo >= 0.30) return "A-Ro-balanced";
  if (pRe >= 0.30 && pRo >= 0.30) return "Re-Ro-balanced";
  return "balanced";
}

function shuffleArray(arr, seed) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function BrandArchetypeQuiz() {
  const [phase, setPhase] = useState("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({ A: 0, Re: 0, Ro: 0 });
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [email, setEmail] = useState("");
  const [archetype, setArchetype] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [direction, setDirection] = useState("forward");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [exCategory, setExCategory] = useState("All");
  const [loadingStep, setLoadingStep] = useState(0);

  useEffect(() => {
    if (phase !== "loading") return;
    const steps = [600, 900, 900, 800, 600];
    let step = 0;
    const advance = () => {
      step++;
      setLoadingStep(step);
      if (step < steps.length) {
        setTimeout(advance, steps[step]);
      } else {
        setTimeout(() => setPhase("result"), 500);
      }
    };
    setTimeout(advance, steps[0]);
    return () => {};
  }, [phase]);

  useEffect(() => {
    const seed = Date.now() % 10000;
    setShuffledQuestions(QUESTIONS.map((q, i) => ({ ...q, options: shuffleArray(q.options, seed + i) })));
  }, []);

  const handleAnswer = (option) => {
    if (animating) return;
    setSelectedOption(option);
    setAnimating(true);
    setDirection("forward");
    const ns = { A: scores.A + option.scores.A, Re: scores.Re + option.scores.Re, Ro: scores.Ro + option.scores.Ro };
    setScores(ns);
    const na = [...answers]; na[currentQ] = option; setAnswers(na);
    setTimeout(() => {
      if (currentQ < shuffledQuestions.length - 1) {
        setCurrentQ(currentQ + 1); setSelectedOption(null); setAnimating(false);
      } else {
        setArchetype(ARCHETYPES[getArchetype(ns)]); setPhase("loading"); setAnimating(false);
      }
    }, 450);
  };

  const handleBack = () => {
    if (animating || currentQ === 0) return;
    setAnimating(true); setDirection("back");
    const prev = answers[currentQ - 1];
    if (prev) setScores({ A: scores.A - prev.scores.A, Re: scores.Re - prev.scores.Re, Ro: scores.Ro - prev.scores.Ro });
    setTimeout(() => { setCurrentQ(currentQ - 1); setSelectedOption(null); setAnimating(false); }, 250);
  };

  const handleEmailSubmit = () => {
    if (!email || !email.includes("@")) return;
    console.log("Email captured:", email);
    setEmailSubmitted(true);
  };

  const progress = shuffledQuestions.length > 0 ? ((currentQ + 1) / shuffledQuestions.length) * 100 : 0;
  if (shuffledQuestions.length === 0) return null;

  const ac = archetype || {};

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFA", color: "#1A1A1A", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .wrap {
          max-width: 600px;
          margin: 0 auto;
          padding: 0 20px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .wrap-top {
          justify-content: flex-start;
          min-height: auto;
          padding-top: 80px;
          padding-bottom: 60px;
        }

        /* Header */
        .hdr {
          position: fixed; top: 0; left: 0; right: 0;
          display: flex; align-items: center; justify-content: center;
          height: 56px;
          border-bottom: 1px solid rgba(0,0,0,0.08);
          background: rgba(250,250,250,0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          z-index: 50;
        }
        .hdr-logo { font-size: 15px; font-weight: 700; letter-spacing: -0.3px; color: #1A1A1A; }

        /* Intro */
        .intro-wrap { text-align: center; padding: 80px 0 40px; }
        .intro-badge {
          display: inline-flex; align-self: center;
          font-size: 12px; font-weight: 500; color: #666;
          border: 1px solid rgba(0,0,0,0.1); border-radius: 100px;
          padding: 6px 14px; margin-bottom: 28px;
          letter-spacing: 0.2px; white-space: nowrap; width: fit-content;
        }
        .intro-h1 {
          font-size: clamp(32px, 7vw, 48px); font-weight: 800;
          line-height: 1.08; letter-spacing: -1.5px; color: #0A0A0A; margin-bottom: 16px;
        }
        .intro-sub {
          font-size: 16px; line-height: 1.6; color: #666;
          max-width: 440px; margin: 0 auto 36px; font-weight: 400;
        }
        .intro-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          background: #0A0A0A; color: #fff; border: none; border-radius: 12px;
          padding: 14px 28px; font-size: 15px; font-weight: 600;
          cursor: pointer; transition: all 0.15s ease; font-family: inherit;
          letter-spacing: -0.2px; margin: 0 auto;
        }
        .intro-btn:hover { background: #333; transform: translateY(-1px); }
        .intro-meta { display: flex; justify-content: center; gap: 24px; margin-top: 28px; }
        .intro-meta span { font-size: 13px; color: #999; }

        /* Testimonials */
        .testi-section {
          margin-top: 48px; display: flex; flex-direction: column; gap: 16px;
          max-width: 420px; margin-left: auto; margin-right: auto;
        }
        .testi-card {
          text-align: left; padding: 20px 24px; background: #fff;
          border: 1px solid rgba(0,0,0,0.06); border-radius: 14px;
        }
        .testi-text { font-size: 14px; line-height: 1.55; color: #333; margin-bottom: 12px; }
        .testi-attr { display: flex; align-items: center; gap: 8px; }
        .testi-name { font-size: 13px; font-weight: 600; color: #1A1A1A; }
        .testi-role { font-size: 12px; color: #999; }

        /* Progress */
        .prog-bar {
          position: fixed; top: 56px; left: 0; height: 2px; z-index: 100;
          background: #0A0A0A; transition: width 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Quiz nav */
        .qnav { display: flex; align-items: center; justify-content: space-between; padding: 12px 0 28px; }
        .back {
          display: flex; align-items: center; gap: 6px;
          background: none; border: none; color: #999;
          font-family: inherit; font-size: 14px; font-weight: 500;
          cursor: pointer; transition: color 0.15s; padding: 4px 0;
        }
        .back:hover { color: #333; }
        .back:disabled { opacity: 0; pointer-events: none; }
        .back svg { width: 16px; height: 16px; }
        .dots { display: flex; gap: 5px; }
        .dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(0,0,0,0.06); transition: all 0.25s; }
        .dot.done { background: rgba(0,0,0,0.2); }
        .dot.now { background: #0A0A0A; transform: scale(1.15); }
        .qnum { font-size: 14px; color: #BBB; font-weight: 500; font-variant-numeric: tabular-nums; }

        /* Question */
        .qtxt {
          font-size: clamp(22px, 5vw, 28px); font-weight: 700;
          line-height: 1.25; letter-spacing: -0.5px; color: #0A0A0A; margin-bottom: 32px;
        }

        /* Options */
        .choices { display: flex; flex-direction: column; gap: 10px; }
        .choice {
          display: block; width: 100%; text-align: left;
          background: #fff; border: 1.5px solid rgba(0,0,0,0.08); border-radius: 14px;
          color: #333; padding: 18px 22px; font-family: inherit;
          font-size: 15px; line-height: 1.5; font-weight: 450;
          cursor: pointer; transition: all 0.12s;
        }
        .choice:hover { border-color: rgba(0,0,0,0.2); }
        .choice:active { transform: scale(0.99); }
        .choice.picked { border-color: #0A0A0A; background: #F5F5F5; }

        /* ═══ RESULT PAGE ═══ */

        /* Hero banner with color */
        .res-hero {
          border-radius: 20px;
          padding: 40px 32px;
          margin-bottom: 32px;
          text-align: center;
        }
        .res-tag {
          font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
          text-transform: uppercase; margin-bottom: 12px;
        }
        .res-name {
          font-size: clamp(40px, 9vw, 60px); font-weight: 800;
          letter-spacing: -2px; line-height: 1.0; margin-bottom: 14px;
        }
        .res-line {
          font-size: 16px; color: #555; line-height: 1.55; max-width: 480px;
          margin: 0 auto;
        }

        /* Score cards with accent */
        .sc-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 32px; }
        .sc-card { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 14px; padding: 20px; }
        .sc-label { font-size: 11px; font-weight: 600; color: #999; letter-spacing: 0.3px; margin-bottom: 8px; }
        .sc-pct { font-size: 28px; font-weight: 800; letter-spacing: -1px; margin-bottom: 10px; }
        .sc-bar { height: 4px; background: rgba(0,0,0,0.04); border-radius: 2px; overflow: hidden; }
        .sc-fill { height: 100%; border-radius: 2px; transition: width 1s cubic-bezier(0.16,1,0.3,1); }

        /* Share row */
        .share-row {
          display: flex; align-items: center; justify-content: center; gap: 10px;
          margin-bottom: 40px;
        }
        .share-btn {
          display: inline-flex; align-items: center; gap: 6px;
          background: #fff; border: 1.5px solid rgba(0,0,0,0.08); border-radius: 100px;
          padding: 10px 20px; font-family: inherit; font-size: 13px; font-weight: 600;
          color: #333; cursor: pointer; transition: all 0.12s;
        }
        .share-btn:hover { border-color: rgba(0,0,0,0.2); background: #F9F9F9; }
        .share-btn svg { width: 15px; height: 15px; }

        /* Result blocks */
        .blk { padding: 28px 0; border-top: 1px solid rgba(0,0,0,0.06); }
        .blk-label { font-size: 11px; font-weight: 700; color: #BBB; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; }
        .blk-title { font-size: 20px; font-weight: 700; color: #0A0A0A; letter-spacing: -0.3px; margin-bottom: 8px; }
        .blk-text { font-size: 15px; line-height: 1.65; color: #555; }
        .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
        .chip {
          font-size: 13px; font-weight: 500; color: #555; background: #fff;
          border: 1px solid rgba(0,0,0,0.08); border-radius: 100px; padding: 7px 16px;
        }

        /* Email capture — playbook CTA */
        .playbook-cta {
          margin-top: 8px; padding: 32px;
          background: #fff; border: 1.5px solid rgba(0,0,0,0.06); border-radius: 16px;
          text-align: center;
        }
        .playbook-badge {
          display: inline-block; font-size: 11px; font-weight: 600;
          letter-spacing: 0.5px; border-radius: 100px;
          padding: 5px 12px; margin-bottom: 16px;
        }
        .playbook-h { font-size: 20px; font-weight: 700; color: #0A0A0A; letter-spacing: -0.3px; margin-bottom: 8px; }
        .playbook-p { font-size: 14px; color: #666; line-height: 1.55; margin-bottom: 20px; max-width: 400px; margin-left: auto; margin-right: auto; }
        .em-row {
          display: flex; max-width: 380px; margin: 0 auto;
          border-radius: 12px; overflow: hidden; border: 1.5px solid rgba(0,0,0,0.1); background: #FAFAFA;
        }
        .em-in {
          flex: 1; border: none; background: transparent; color: #1A1A1A;
          padding: 13px 16px; font-family: inherit; font-size: 14px; outline: none;
        }
        .em-in::placeholder { color: #CCC; }
        .em-go {
          background: #0A0A0A; color: #fff; border: none; padding: 13px 20px;
          font-family: inherit; font-size: 13px; font-weight: 600;
          cursor: pointer; transition: background 0.15s; white-space: nowrap;
        }
        .em-go:hover { background: #333; }
        .em-note { font-size: 12px; color: #BBB; margin-top: 10px; }
        .em-success {
          font-size: 14px; font-weight: 600; color: #16A34A; padding: 16px 0;
        }

        /* War Room CTA */
        .wr-cta {
          margin-top: 16px; padding: 32px;
          border-radius: 16px; text-align: center;
          background: #0A0A0A; color: #fff;
        }
        .wr-h { font-size: 22px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 8px; }
        .wr-p { font-size: 14px; color: rgba(255,255,255,0.6); line-height: 1.55; margin-bottom: 20px; max-width: 420px; margin-left: auto; margin-right: auto; }
        .wr-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: #fff; color: #0A0A0A; border: none; border-radius: 10px;
          padding: 14px 28px; font-family: inherit; font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all 0.15s; letter-spacing: -0.2px;
        }
        .wr-btn:hover { background: #F0F0F0; transform: translateY(-1px); }
        .wr-price {
          font-size: 12px; color: rgba(255,255,255,0.35); margin-top: 12px;
        }

        /* Footer */
        .foot {
          text-align: center; padding: 32px 0 24px;
          font-size: 12px; color: #CCC;
        }
        .foot a { color: #999; text-decoration: none; }
        .foot a:hover { color: #666; }

        /* Loading screen */
        .load-wrap {
          text-align: center;
          padding: 80px 0 40px;
        }
        .load-spinner {
          width: 40px; height: 40px;
          margin: 0 auto 32px;
          border: 3px solid rgba(0,0,0,0.06);
          border-top-color: #0A0A0A;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .load-title {
          font-size: 20px; font-weight: 700; color: #0A0A0A;
          letter-spacing: -0.3px; margin-bottom: 32px;
        }
        .load-steps {
          display: flex; flex-direction: column; gap: 0;
          max-width: 280px; margin: 0 auto;
          text-align: left;
        }
        .load-step {
          display: flex; align-items: center; gap: 12px;
          padding: 10px 0;
          font-size: 14px; color: #CCC;
          transition: color 0.4s ease;
        }
        .load-step.done { color: #1A1A1A; }
        .load-step.active { color: #999; }
        .load-check {
          width: 18px; height: 18px; flex-shrink: 0;
          border-radius: 50%;
          border: 1.5px solid #DDD;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.3s ease;
        }
        .load-step.done .load-check {
          background: #0A0A0A; border-color: #0A0A0A;
        }
        .load-step.active .load-check {
          border-color: #999;
          animation: pulseDot 1s ease-in-out infinite;
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        .load-check svg { width: 10px; height: 10px; }

        /* Gap / Watch Out card — soft red */
        .gap-card {
          padding: 24px 28px;
          background: rgba(220, 38, 38, 0.05);
          border: 1px solid rgba(220, 38, 38, 0.12);
          border-radius: 14px;
          margin-bottom: 0;
        }
        .gap-label {
          font-size: 11px; font-weight: 700; color: #DC2626;
          text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;
          display: flex; align-items: center; gap: 6px;
        }
        .gap-label svg { width: 14px; height: 14px; }
        .gap-title { font-size: 20px; font-weight: 700; color: #B91C1C; letter-spacing: -0.3px; margin-bottom: 8px; }
        .gap-text { font-size: 15px; line-height: 1.65; color: #7F1D1D; opacity: 0.75; }

        /* Category filter */
        .cat-row {
          display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px;
        }
        .cat-pill {
          font-size: 12px; font-weight: 600; color: #888;
          background: #fff; border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 100px; padding: 6px 14px;
          cursor: pointer; transition: all 0.12s;
          font-family: inherit;
        }
        .cat-pill:hover { border-color: rgba(0,0,0,0.2); color: #333; }
        .cat-pill.on { background: #0A0A0A; color: #fff; border-color: #0A0A0A; }

        /* Animations */
        .fin { animation: fin 0.4s ease forwards; }
        @keyframes fin { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .sup { animation: sup 0.35s cubic-bezier(0.16,1,0.3,1) forwards; }
        @keyframes sup { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .sdn { animation: sdn 0.3s cubic-bezier(0.16,1,0.3,1) forwards; }
        @keyframes sdn { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 480px) {
          .wrap { padding: 0 16px; }
          .sc-grid { grid-template-columns: 1fr; gap: 8px; }
          .em-row { flex-direction: column; }
          .em-go { border-radius: 0; }
          .intro-meta { gap: 16px; }
          .res-hero { padding: 32px 20px; }
          .share-row { flex-direction: column; }
        }
      `}</style>

      <div className="hdr"><span className="hdr-logo">differ</span></div>

      {/* ═══ INTRO ═══ */}
      {phase === "intro" && (
        <div className="wrap intro-wrap fin">
          <div className="intro-badge">Brand Positioning Diagnostic</div>
          <h1 className="intro-h1">What's your<br />brand archetype?</h1>
          <p className="intro-sub">
            Every brand broadcasts a signal — aspirational, relatable, or root-for. Most don't know which one they're actually sending.
          </p>
          <button className="intro-btn" onClick={() => setPhase("quiz")}>
            Take the diagnostic
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
          <div className="intro-meta">
            <span>12 questions</span>
            <span>3 minutes</span>
            <span>Free</span>
          </div>
          <div className="testi-section">
            <div className="testi-card">
              <p className="testi-text">"Took this in 3 minutes and it nailed the exact gap I've been feeling in my brand for months."</p>
              <div className="testi-attr">
                <span className="testi-name">Jordan M.</span>
                <span className="testi-role">Founder, creative agency</span>
              </div>
            </div>
            <div className="testi-card">
              <p className="testi-text">"I thought I was building a relatable brand. Turns out I was aspirational with a relatability gap. Changed how I think about my content."</p>
              <div className="testi-attr">
                <span className="testi-name">Priya K.</span>
                <span className="testi-role">DTC brand strategist</span>
              </div>
            </div>
            <div className="testi-card">
              <p className="testi-text">"Sent this to my whole team. We finally have shared language for what we're actually trying to do with our positioning."</p>
              <div className="testi-attr">
                <span className="testi-name">Marcus T.</span>
                <span className="testi-role">VP Marketing, Series B startup</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ QUIZ ═══ */}
      {phase === "quiz" && (
        <>
          <div className="prog-bar" style={{ width: `${progress}%` }} />
          <div className="wrap" style={{ paddingTop: 72 }} key={currentQ}>
            <div className="qnav">
              <button className="back" onClick={handleBack} disabled={currentQ === 0 || animating}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
                Back
              </button>
              <div className="dots">
                {shuffledQuestions.map((_, i) => (
                  <div key={i} className={`dot${i === currentQ ? " now" : i < currentQ && answers[i] ? " done" : ""}`} />
                ))}
              </div>
              <div className="qnum">{currentQ + 1}/{shuffledQuestions.length}</div>
            </div>
            <div className={`qtxt ${direction === "back" ? "sdn" : "sup"}`}>
              {shuffledQuestions[currentQ].question}
            </div>
            <div className="choices">
              {shuffledQuestions[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  className={`choice ${direction === "back" ? "sdn" : "sup"} ${selectedOption === opt ? "picked" : ""}`}
                  style={{ animationDelay: `${0.04 + i * 0.04}s` }}
                  onClick={() => handleAnswer(opt)}
                  disabled={animating}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ═══ LOADING ═══ */}
      {phase === "loading" && (
        <div className="wrap load-wrap fin">
          <div className="load-spinner" />
          <div className="load-title">Analyzing your responses</div>
          <div className="load-steps">
            {[
              "Scoring aspirational signals",
              "Scoring relatability signals",
              "Scoring root-for signals",
              "Identifying your archetype",
              "Building your report",
            ].map((label, i) => {
              const state = i < loadingStep ? "done" : i === loadingStep ? "active" : "";
              return (
                <div key={i} className={`load-step ${state}`}>
                  <div className="load-check">
                    {i < loadingStep && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </div>
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══ RESULT — full report, ungated ═══ */}
      {phase === "result" && archetype && (
        <div className="wrap wrap-top fin">

          {/* Colored hero banner */}
          <div className="res-hero" style={{ background: ac.accentLight, border: `1px solid ${ac.accentMid}` }}>
            <div className="res-tag" style={{ color: ac.accent }}>Your Brand Archetype</div>
            <div className="res-name" style={{ color: ac.accent }}>{ac.name}</div>
            <div className="res-line">{ac.tagline}</div>
          </div>

          {/* Score cards */}
          <div className="sc-grid">
            {[
              { label: "Aspirational", val: scores.A },
              { label: "Relatable", val: scores.Re },
              { label: "Root-for", val: scores.Ro },
            ].map((s) => {
              const total = scores.A + scores.Re + scores.Ro;
              const pct = total > 0 ? Math.round((s.val / total) * 100) : 33;
              return (
                <div className="sc-card" key={s.label}>
                  <div className="sc-label">{s.label}</div>
                  <div className="sc-pct" style={{ color: ac.accent }}>{pct}%</div>
                  <div className="sc-bar"><div className="sc-fill" style={{ width: `${pct}%`, background: ac.accent }} /></div>
                </div>
              );
            })}
          </div>

          {/* ── FUNNEL: Email capture for playbook (moved up) ── */}
          <div className="playbook-cta" style={{ marginBottom: 24 }}>
            <div className="playbook-badge" style={{ background: ac.accentLight, color: ac.accent, border: `1px solid ${ac.accentMid}` }}>
              Free playbook
            </div>
            <div className="playbook-h">Get the {ac.name} playbook</div>
            <div className="playbook-p">
              The deeper breakdown for your archetype — specific tactics, pitfalls to avoid, and the positioning moves that work for brands in your lane.
            </div>
            {!emailSubmitted ? (
              <>
                <div className="em-row">
                  <input type="email" className="em-in" placeholder="your@email.com" value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleEmailSubmit()}
                  />
                  <button className="em-go" onClick={handleEmailSubmit}>Send it</button>
                </div>
                <div className="em-note">Joins Differ as a free subscriber</div>
              </>
            ) : (
              <div className="em-success">Check your inbox — your playbook is on the way.</div>
            )}
          </div>

          {/* Share + Retake */}
          <div className="share-row">
            <button className="share-btn" onClick={() => {
              const text = `I'm ${ac.name} — my dominant brand signal is ${ac.dominant.toLowerCase()} and my gap is ${ac.gap.toLowerCase()}. Take the Brand Archetype quiz: `;
              if (navigator.share) { navigator.share({ text }); }
              else { navigator.clipboard.writeText(text); }
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              Share your result
            </button>
            <button className="share-btn" onClick={() => {
              setPhase("intro"); setCurrentQ(0); setScores({ A: 0, Re: 0, Ro: 0 });
              setAnswers([]); setArchetype(null); setEmailSubmitted(false); setEmail(""); setExCategory("All");
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
              Retake
            </button>
          </div>

          {/* Dominant Signal */}
          <div className="blk">
            <div className="blk-label">Dominant Signal</div>
            <div className="blk-title">{ac.dominant}</div>
            <div className="blk-text">{ac.dominantDesc}</div>
          </div>

          {/* Watch Out — soft red card */}
          <div className="blk" style={{ borderTop: "none", paddingTop: 0 }}>
            <div className="gap-card">
              <div className="gap-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                Watch out
              </div>
              <div className="gap-title">{ac.gap} gap</div>
              <div className="gap-text">{ac.gapDesc}</div>
            </div>
          </div>

          {/* First Move */}
          <div className="blk">
            <div className="blk-label">First Move</div>
            <div className="blk-text">{ac.firstMove}</div>
          </div>

          {/* Brands in Your Lane — with category filter */}
          <div className="blk">
            <div className="blk-label">Brands in Your Lane</div>
            <div className="cat-row">
              {Object.keys(ac.examples).map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill${exCategory === cat ? " on" : ""}`}
                  onClick={() => setExCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="chips">
              {(ac.examples[exCategory] || ac.examples.All).map((ex) => (
                <span className="chip" key={ex}>{ex}</span>
              ))}
            </div>
          </div>

          {/* ── FUNNEL: War Room CTA ── */}
          <div className="wr-cta">
            <div className="wr-h">Your archetype tells you where to play.<br />The War Room teaches you how to win.</div>
            <div className="wr-p">
              Live strategy sessions. Positioning frameworks. Hot seats where your brand gets diagnosed in real time. A community of operators who think like this.
            </div>
            <button className="wr-btn" onClick={() => window.open("https://differ.so", "_blank")}>
              Join the War Room
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
            <div className="wr-price">$50/month · Cancel anytime</div>
          </div>

          <div className="foot">
            Built by <a href="https://differ.so" target="_blank" rel="noopener">Differ</a>
          </div>
        </div>
      )}
    </div>
  );
}
