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
      Beauty: ["La Mer", "Tom Ford Beauty", "Augustinus Bader", "Byredo"],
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
      Beauty: ["Glossier", "Milk Makeup", "e.l.f. Cosmetics", "Rare Beauty"],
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
      Beauty: ["The Ordinary", "Ethique", "Cocokind", "Hanahana Beauty"],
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
      Beauty: ["Fenty Beauty", "Pat McGrath Labs", "Merit", "Róen"],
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
      Beauty: ["Topicals", "Ami Colé", "Tower 28", "Live Tinted"],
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
      Beauty: ["The Body Shop", "Lush", "Beautycounter", "54 Thrones"],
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
      Beauty: ["MAC Cosmetics", "Charlotte Tilbury", "Nars", "Kiehl's"],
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
  const [exCategory, setExCategory] = useState("Music");
  const [loadingStep, setLoadingStep] = useState(0);
  const [userName, setUserName] = useState("");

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
        setTimeout(() => setPhase("email"), 500);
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

  const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

  const handleEmailSubmit = () => {
    if (!isValidEmail(email) || !userName.trim()) return;
    console.log("Email captured:", email, "Name:", userName);
    setEmailSubmitted(true);
    setPhase("result");
  };

  const progress = shuffledQuestions.length > 0 ? ((currentQ + 1) / shuffledQuestions.length) * 100 : 0;
  if (shuffledQuestions.length === 0) return null;

  const ac = archetype || {};

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFA", color: "#1A1A1A", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", position: "relative" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }

        /* Subtle noise texture overlay */
        .noise-bg {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          opacity: 0.4;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E");
          background-repeat: repeat;
          background-size: 256px 256px;
        }

        .wrap {
          max-width: 600px;
          margin: 0 auto;
          padding: 0 20px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          z-index: 1;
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
        .hdr-logo { height: 20px; display: block; }

        /* Intro */
        .intro-wrap { text-align: center; padding: 120px 0 40px; }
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
          margin-top: 40px; display: flex; flex-direction: column; gap: 16px;
          max-width: 420px; margin-left: auto; margin-right: auto;
        }

        /* Archetype visual diagram */
        .arch-visual {
          margin-top: 40px; margin-bottom: 8px;
          padding: 28px 24px;
          background: #fff;
          border: 1px solid rgba(0,0,0,0.06);
          border-radius: 16px;
          max-width: 420px;
          margin-left: auto; margin-right: auto;
        }
        .arch-visual-title {
          font-size: 11px; font-weight: 700; color: #999;
          text-transform: uppercase; letter-spacing: 1px;
          text-align: center; margin-bottom: 20px;
        }
        /* Fanned result cards */
        .fan-wrap {
          margin-top: 40px; margin-bottom: 8px;
          max-width: 420px; margin-left: auto; margin-right: auto;
        }
        .fan-cards {
          position: relative;
          height: 240px;
          margin-bottom: 16px;
        }
        .fan-card {
          position: absolute;
          width: 260px;
          left: 50%;
          margin-left: -130px;
          background: #fff;
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 14px;
          padding: 20px 22px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
          transition: transform 0.3s ease;
        }
        .fan-card-3 {
          transform: rotate(-6deg) translateY(8px);
          z-index: 1;
        }
        .fan-card-2 {
          transform: rotate(4deg) translateY(4px);
          z-index: 2;
        }
        .fan-card-1 {
          transform: rotate(0deg) translateY(0px);
          z-index: 3;
        }
        .fan-tag {
          font-size: 9px; font-weight: 700;
          letter-spacing: 1px; text-transform: uppercase;
          margin-bottom: 6px;
        }
        .fan-name {
          font-size: 22px; font-weight: 800;
          letter-spacing: -0.5px; margin-bottom: 3px; line-height: 1.1;
        }
        .fan-type {
          font-size: 11px; color: #999; font-weight: 500;
          margin-bottom: 14px;
        }
        .fan-bars { display: flex; flex-direction: column; gap: 7px; }
        .fan-bar-row {
          display: flex; align-items: center; gap: 8px;
        }
        .fan-bar-lbl {
          font-size: 9px; font-weight: 700; color: #BBB;
          letter-spacing: 0.5px; width: 34px; flex-shrink: 0;
        }
        .fan-bar-track {
          flex: 1; height: 4px; background: rgba(0,0,0,0.04);
          border-radius: 2px; overflow: hidden;
        }
        .fan-bar-fill { height: 100%; border-radius: 2px; }
        .fan-bar-pct {
          font-size: 11px; font-weight: 700; color: #444;
          width: 28px; flex-shrink: 0; text-align: right;
        }
        .fan-caption {
          text-align: center;
          font-size: 14px; font-weight: 600; color: #888;
          letter-spacing: -0.2px;
        }

        @media (max-width: 480px) {
          .fan-card { width: 230px; margin-left: -115px; padding: 16px 18px; }
          .fan-cards { height: 220px; }
          .fan-name { font-size: 19px; }
        }

        /* What you'll get */
        .wyg {
          margin-top: 32px; margin-bottom: 8px;
          max-width: 420px; margin-left: auto; margin-right: auto;
          text-align: left;
        }
        .wyg-title {
          font-size: 16px; font-weight: 700; color: #0A0A0A;
          margin-bottom: 16px; text-align: center;
        }
        .wyg-items { display: flex; flex-direction: column; gap: 12px; }
        .wyg-item {
          display: flex; align-items: flex-start; gap: 12px;
          font-size: 14px; color: #444; line-height: 1.45;
        }
        .wyg-check {
          width: 20px; height: 20px; flex-shrink: 0;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.06);
          display: flex; align-items: center; justify-content: center;
          margin-top: 1px;
        }
        .wyg-check svg { width: 11px; height: 11px; }

        /* Footer standout line */
        .intro-footer-line {
          margin-top: 40px;
          padding-top: 24px;
          border-top: 1px solid rgba(0,0,0,0.06);
          text-align: center;
          max-width: 420px;
          margin-left: auto; margin-right: auto;
        }
        .intro-footer-text {
          font-size: 15px; font-weight: 500; color: #555;
          line-height: 1.5; font-style: italic;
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
        .choice.picked { border-color: #0A0A0A; background: rgba(0, 0, 0, 0.04); }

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

        /* Email gate (post-loading) */
        .gate-wrap { text-align: center; padding: 120px 0 40px; }
        .gate-icon {
          width: 56px; height: 56px; margin: 0 auto 20px;
          border-radius: 16px; display: flex; align-items: center; justify-content: center;
        }
        .gate-icon svg { width: 28px; height: 28px; }
        .gate-h {
          font-size: clamp(24px, 5vw, 32px); font-weight: 800;
          letter-spacing: -0.8px; color: #0A0A0A; margin-bottom: 10px; line-height: 1.15;
        }
        .gate-p {
          font-size: 15px; color: #666; line-height: 1.55;
          max-width: 400px; margin: 0 auto 32px;
        }
        .gate-form {
          display: flex; flex-direction: column; gap: 10px;
          max-width: 360px; margin: 0 auto;
        }
        .gate-input {
          width: 100%; background: #fff;
          border: 1.5px solid rgba(0,0,0,0.1);
          border-radius: 12px; color: #1A1A1A;
          padding: 14px 18px; font-family: inherit; font-size: 15px;
          outline: none; transition: border-color 0.2s;
        }
        .gate-input::placeholder { color: #CCC; }
        .gate-input:focus { border-color: rgba(0, 0, 0, 0.3); }
        .gate-btn {
          width: 100%; background: #0A0A0A; color: #fff; border: none;
          border-radius: 12px; padding: 15px 24px;
          font-family: inherit; font-size: 15px; font-weight: 600;
          cursor: pointer; transition: all 0.15s; letter-spacing: -0.2px;
        }
        .gate-btn:hover { background: #333; }
        .gate-btn:disabled { background: #CCC; cursor: default; }
        .gate-note { font-size: 12px; color: #BBB; margin-top: 8px; }

        /* Blurred premium section */
        .premium-wrap {
          position: relative; margin-top: 8px; margin-bottom: 0;
        }
        .premium-blur {
          filter: blur(6px); -webkit-filter: blur(6px);
          pointer-events: none; user-select: none;
          opacity: 0.5;
        }
        .premium-blur .blk { padding: 20px 0; }
        .premium-blur .blk-title { background: #DDD; color: transparent; border-radius: 6px; display: inline-block; }
        .premium-blur .blk-text { background: #E8E8E8; color: transparent; border-radius: 6px; margin-top: 4px; }
        .premium-overlay {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          z-index: 5;
        }
        .premium-card {
          background: #fff;
          border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 16px;
          padding: 32px 28px;
          text-align: center;
          max-width: 380px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.08);
        }
        .premium-badge {
          display: inline-block; font-size: 11px; font-weight: 700;
          letter-spacing: 0.5px; color: #0A0A0A;
          background: rgba(0, 0, 0, 0.06);
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 100px; padding: 5px 12px;
          margin-bottom: 14px;
        }
        .premium-h {
          font-size: 20px; font-weight: 700; color: #0A0A0A;
          letter-spacing: -0.3px; margin-bottom: 8px; line-height: 1.25;
        }
        .premium-p {
          font-size: 14px; color: #666; line-height: 1.5;
          margin-bottom: 20px;
        }
        .premium-items {
          text-align: left; display: flex; flex-direction: column; gap: 8px;
          margin-bottom: 20px;
        }
        .premium-item {
          display: flex; align-items: flex-start; gap: 8px;
          font-size: 13px; color: #444; line-height: 1.4;
        }
        .premium-item-icon {
          width: 18px; height: 18px; flex-shrink: 0;
          border-radius: 50%; background: rgba(0, 0, 0, 0.06);
          display: flex; align-items: center; justify-content: center;
          margin-top: 1px;
        }
        .premium-item-icon svg { width: 10px; height: 10px; }
        .premium-buy {
          width: 100%; background: #0A0A0A; color: #fff; border: none;
          border-radius: 10px; padding: 14px 24px;
          font-family: inherit; font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all 0.15s; letter-spacing: -0.2px;
        }
        .premium-buy:hover { background: #333; transform: translateY(-1px); }
        .premium-price { font-size: 12px; color: #999; margin-top: 8px; }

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

      <div className="noise-bg" />

      <div className="hdr"><svg className="hdr-logo" viewBox="0 0 509 149" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M497.003 21.4573C502.699 21.4573 507.316 16.9713 507.316 11.4375C507.316 5.90375 502.699 1.41772 497.003 1.41772C491.307 1.41772 486.689 5.90375 486.689 11.4375C486.689 16.9713 491.307 21.4573 497.003 21.4573Z" stroke="black" strokeWidth="2.835" strokeMiterlimit="10"/><path d="M84.0099 54.3213C80.5445 49.4359 76.0441 45.5973 70.5086 42.8522C64.9505 40.0838 58.6274 38.7112 51.4717 38.7112C35.9902 38.7112 23.5915 43.7828 14.3431 53.9491C5.09468 64.0921 0.459229 78.0272 0.459229 95.731C0.459229 111.085 5.16219 123.671 14.5681 133.488C23.974 143.306 35.5626 148.191 49.3115 148.191C57.6598 148.191 64.658 146.795 70.2835 144.004C75.9091 141.212 80.9046 136.745 85.315 130.58V144.957H115.265V4.79248H84.0324V54.3213H84.0099ZM78.0693 116.785C73.5239 122.508 66.9082 125.346 58.1774 125.346C49.4465 125.346 42.9659 122.461 38.713 116.692C34.3925 110.969 32.2323 103.338 32.2323 93.7536C32.2323 84.8668 34.3475 77.4223 38.5554 71.4203C42.7634 65.4182 49.379 62.4171 58.3799 62.4171C64.298 62.4171 69.4735 64.0689 73.9514 67.3723C81.2196 72.8394 84.865 81.9123 84.865 94.6144C84.865 103.687 82.5922 111.085 78.0468 116.808L78.0693 116.785Z" fill="black" stroke="black" strokeWidth="0.919" strokeMiterlimit="10"/><path d="M159.828 3.54822H127.513V28.621H159.828V3.54822Z" fill="black" stroke="black" strokeWidth="0.919" strokeMiterlimit="10"/><path d="M461.649 38.5959C461.23 38.5726 460.741 38.5493 460.136 38.5493C450.59 38.5493 442.838 40.6698 436.878 44.934C433.222 47.4739 428.939 52.2042 424.026 59.1481V41.0193H393.597V77.51C392.014 70.3797 389.104 64.0182 384.797 58.4724C379.512 51.4818 372.784 46.3554 364.658 43.1165C356.533 39.8775 347.407 38.2464 337.256 38.2464C320.191 38.2464 306.292 43.0465 295.606 52.6469C294.209 53.9052 292.905 55.2334 291.694 56.6315V41.9747H269.973V33.1898C269.973 31.1626 270.811 29.2984 272.464 27.6207C274.117 25.943 277.143 25.1507 281.52 25.2439C285.897 25.3371 289.017 25.4769 290.856 25.6633V3.54985C287.923 3.36343 285.595 3.22362 283.895 3.13041C282.195 3.0372 280.286 2.9906 278.214 2.9906C259.869 2.9906 248.298 6.11305 243.502 12.3347C238.939 16.529 236.657 24.1953 236.657 35.3103V41.998H208.626V33.2131C208.626 31.1859 209.464 29.3217 211.117 27.644C212.77 25.9663 215.797 25.174 220.174 25.2672C224.551 25.3604 227.67 25.5002 229.51 25.6866V3.54985C226.576 3.36343 224.248 3.22362 222.548 3.13041C220.849 3.0372 218.94 2.9906 216.868 2.9906C198.522 2.9906 186.951 6.11305 182.155 12.3347C177.592 16.529 175.31 24.1953 175.31 35.3103V39.9474H127.513V144.992H159.828V61.1521H175.66V144.992H208.626V61.1521H237.006V144.992H269.973V61.1521H288.272C282.475 69.8437 279.541 80.8189 279.541 94.0544C279.541 113.255 285.478 127.12 297.328 135.648C309.179 144.177 322.868 148.418 338.374 148.418C357.162 148.418 371.783 143.361 382.213 133.248C388.918 126.887 392.689 120.619 393.504 114.467H360.957C359.234 117.519 357.255 119.896 355.02 121.621C350.922 124.79 345.591 126.397 339.026 126.397C332.833 126.397 327.548 125.092 323.148 122.483C315.907 118.288 312.066 110.972 311.623 100.556H393.551V144.992H425.656V95.2894C425.656 86.9706 426.89 80.7956 429.358 76.7877C433.758 69.6573 442.372 66.1154 455.2 66.1154C456.178 66.1154 457.435 66.1387 458.995 66.2086C460.555 66.2785 462.347 66.395 464.373 66.5815V38.7357C462.953 38.6658 462.045 38.6192 461.626 38.5959H461.649ZM312.461 82.6132C313.509 75.8789 316.07 70.5428 320.121 66.5815C324.172 62.6434 329.899 60.6628 337.279 60.6628C344.054 60.6628 349.758 62.5269 354.345 66.2319C358.931 69.9602 361.492 75.4129 362.004 82.5898H312.461V82.6132Z" fill="black" stroke="black" strokeWidth="0.919" strokeMiterlimit="10"/></svg></div>

      {/* ═══ INTRO ═══ */}
      {phase === "intro" && (
        <div className="wrap intro-wrap fin">
          <div className="intro-badge">Brand Positioning Diagnostic</div>
          <h1 className="intro-h1">Discover Your Brand<br />Archetype in 3 Minutes</h1>
          <p className="intro-sub">
            Your brand is sending a signal — people aspire to be in your world, they relate to you, or they're rooting for you. If you're sending the wrong signal, you're creating confusion — resulting in lost trust, engagement, and sales.
          </p>
          <button className="intro-btn" onClick={() => setPhase("quiz")}>
            Find My Brand Archetype
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
          <div className="intro-meta">
            <span>12 questions</span>
            <span>3 minutes</span>
            <span>Instant clarity on where to play</span>
          </div>

          {/* Fanned result cards */}
          <div className="fan-wrap">
            <div className="fan-cards">
              <div className="fan-card fan-card-3">
                <div className="fan-tag" style={{ color: "#16A34A" }}>Your Brand Archetype</div>
                <div className="fan-name" style={{ color: "#16A34A" }}>The Underwriter</div>
                <div className="fan-type">Root-for</div>
                <div className="fan-bars">
                  <div className="fan-bar-row"><span className="fan-bar-lbl">ASP</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "18%", background: "#16A34A" }} /></div><span className="fan-bar-pct">18%</span></div>
                  <div className="fan-bar-row"><span className="fan-bar-lbl">REL</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "24%", background: "#16A34A" }} /></div><span className="fan-bar-pct">24%</span></div>
                  <div className="fan-bar-row"><span className="fan-bar-lbl">ROOT</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "58%", background: "#16A34A" }} /></div><span className="fan-bar-pct">58%</span></div>
                </div>
              </div>
              <div className="fan-card fan-card-2">
                <div className="fan-tag" style={{ color: "#2563EB" }}>Your Brand Archetype</div>
                <div className="fan-name" style={{ color: "#2563EB" }}>The Frequency</div>
                <div className="fan-type">Relatable</div>
                <div className="fan-bars">
                  <div className="fan-bar-row"><span className="fan-bar-lbl">ASP</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "22%", background: "#2563EB" }} /></div><span className="fan-bar-pct">22%</span></div>
                  <div className="fan-bar-row"><span className="fan-bar-lbl">REL</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "53%", background: "#2563EB" }} /></div><span className="fan-bar-pct">53%</span></div>
                  <div className="fan-bar-row"><span className="fan-bar-lbl">ROOT</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "25%", background: "#2563EB" }} /></div><span className="fan-bar-pct">25%</span></div>
                </div>
              </div>
              <div className="fan-card fan-card-1">
                <div className="fan-tag" style={{ color: "#7C3AED" }}>Your Brand Archetype</div>
                <div className="fan-name" style={{ color: "#7C3AED" }}>The Tastemaker</div>
                <div className="fan-type">Aspirational + Relatable</div>
                <div className="fan-bars">
                  <div className="fan-bar-row"><span className="fan-bar-lbl">ASP</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "48%", background: "#7C3AED" }} /></div><span className="fan-bar-pct">48%</span></div>
                  <div className="fan-bar-row"><span className="fan-bar-lbl">REL</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "35%", background: "#7C3AED" }} /></div><span className="fan-bar-pct">35%</span></div>
                  <div className="fan-bar-row"><span className="fan-bar-lbl">ROOT</span><div className="fan-bar-track"><div className="fan-bar-fill" style={{ width: "17%", background: "#7C3AED" }} /></div><span className="fan-bar-pct">17%</span></div>
                </div>
              </div>
            </div>
            <div className="fan-caption">7 possible archetypes. Which one are you?</div>
          </div>

          {/* What you'll get */}
          <div className="wyg">
            <div className="wyg-title">After taking this, you'll know:</div>
            <div className="wyg-items">
              <div className="wyg-item">
                <div className="wyg-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                Your dominant brand archetype
              </div>
              <div className="wyg-item">
                <div className="wyg-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                Where your messaging is misaligned
              </div>
              <div className="wyg-item">
                <div className="wyg-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                How to fix your positioning immediately
              </div>
            </div>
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

          <div className="intro-footer-line">
            <p className="intro-footer-text">
              Most brands don't fail because of bad products.<br />
              They fail because they send the wrong signal.
            </p>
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

      {/* ═══ EMAIL GATE (after loading) ═══ */}
      {phase === "email" && archetype && (
        <div className="wrap gate-wrap fin">
          <div className="gate-icon" style={{ background: "rgba(22, 163, 74, 0.08)" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <div className="gate-h">Your results are ready.</div>
          <div className="gate-p">
            Enter your name and email to unlock your full Brand Archetype report.
          </div>
          <div className="gate-form">
            <input type="text" className="gate-input" placeholder="First name" value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <input type="email" className="gate-input" placeholder="Email address" value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleEmailSubmit()}
            />
            <button className="gate-btn" onClick={handleEmailSubmit}
              disabled={!isValidEmail(email) || !userName.trim()}>
              Reveal My Results
            </button>
          </div>
          <div className="gate-note">Joins Differ as a free subscriber. Unsubscribe anytime.</div>
        </div>
      )}

      {/* ═══ RESULT ═══ */}
      {phase === "result" && archetype && (
        <div className="wrap wrap-top fin">

          {/* Page title */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#999", letterSpacing: "0.5px", marginBottom: 4 }}>{userName ? `${userName}'s` : "Your"} Brand Archetype Report</div>
          </div>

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
              setAnswers([]); setArchetype(null); setEmailSubmitted(false); setEmail(""); setExCategory("Music"); setUserName("");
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

          {/* How to Win With This Archetype */}
          <div className="blk">
            <div className="blk-label">How to Win With This Archetype</div>
            <div className="blk-text">{ac.firstMove}</div>
          </div>

          {/* Examples of Brands That Match Your Archetype — with category filter (no "All") */}
          <div className="blk">
            <div className="blk-label">Examples of Brands That Match Your Archetype</div>
            <div className="cat-row">
              {Object.keys(ac.examples).filter(cat => cat !== "All").map((cat) => (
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
              {(ac.examples[exCategory] || ac.examples.Music).map((ex) => (
                <span className="chip" key={ex}>{ex}</span>
              ))}
            </div>
          </div>

          {/* ── PREMIUM: Positioning Playbook ── */}
          <div className="premium-wrap">
            <div className="premium-blur">
              <div className="blk">
                <div className="blk-label">Your {ac.name} Positioning Playbook</div>
                <div className="blk-title">1. The 5 messaging traps for your archetype</div>
                <div className="blk-text">The specific things you're probably saying and doing that undermine your dominant signal — and the exact rewrites to fix them this week.</div>
              </div>
              <div className="blk">
                <div className="blk-title">2. Content strategy by signal type</div>
                <div className="blk-text">What to post, how often, and what tone to use based on your archetype. Includes a content calendar template built for your dominant signal.</div>
              </div>
              <div className="blk">
                <div className="blk-title">3. Pricing and packaging alignment</div>
                <div className="blk-text">How to price in a way that reinforces your archetype instead of contradicting it. Includes pricing psychology specific to your signal type.</div>
              </div>
              <div className="blk">
                <div className="blk-title">4. How to analyze your competition</div>
                <div className="blk-text">A framework for reading your competitors' signals, spotting where they're misaligned, and finding the positioning white space they're leaving open for you.</div>
              </div>
              <div className="blk">
                <div className="blk-title">5. 90-day signal amplification plan</div>
                <div className="blk-text">A sequenced action plan — what to change in week 1, month 1, and month 3 to make your dominant signal louder and your gap smaller.</div>
              </div>
            </div>
            <div className="premium-overlay">
              <div className="premium-card">
                <div className="premium-badge">Positioning Playbook</div>
                <div className="premium-h">Unlock Your {ac.name}<br />Playbook</div>
                <div className="premium-p">
                  Go beyond the diagnosis. Get a bundle of frameworks and a 90-day plan for your archetype.
                </div>
                <div className="premium-items">
                  <div className="premium-item">
                    <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                    5 messaging traps + rewrites
                  </div>
                  <div className="premium-item">
                    <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                    Content strategy + calendar template
                  </div>
                  <div className="premium-item">
                    <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                    Pricing &amp; packaging playbook
                  </div>
                  <div className="premium-item">
                    <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                    How to analyze competition
                  </div>
                  <div className="premium-item">
                    <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                    90-day signal amplification plan
                  </div>
                </div>
                <button className="premium-buy" onClick={() => window.open("https://differ.so", "_blank")}>
                  Get the Playbook — $47
                </button>
                <div className="premium-price">One-time purchase. Instant access.</div>
              </div>
            </div>
          </div>

          {/* ── War Room — disconnected section with video ── */}
          <div style={{ marginTop: 48, paddingTop: 40, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#999", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Go deeper</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.5px", lineHeight: 1.2 }}>Want custom guidance<br />on your archetype?</div>
            </div>

            {/* Video placeholder — replace src with your actual video */}
            <div style={{
              width: "100%", aspectRatio: "16/9", borderRadius: 14, overflow: "hidden",
              background: "#111", marginBottom: 24, position: "relative",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {/* Replace this entire div with: <video src="/war-room-clip.mp4" autoPlay muted loop playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} /> */}
              <div style={{ textAlign: "center" }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px",
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 500 }}>War Room preview</div>
              </div>
            </div>

            <div style={{
              background: "#fff", border: "1.5px solid rgba(0,0,0,0.06)", borderRadius: 16,
              padding: "28px 28px 32px", textAlign: "center",
            }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.3px", marginBottom: 12 }}>
                Sign up for The War Room
              </div>
              <div style={{ fontSize: 14, color: "#555", lineHeight: 1.6, marginBottom: 20, maxWidth: 420, marginLeft: "auto", marginRight: "auto" }}>
                The playbook gives you a framework to start. The War Room gives you monthly strategy live streams &amp; ask Amanda anything to fix your positioning live, pressure test your strategy, and getting clarity on what to do next throughout the year.
              </div>
              <div className="premium-items" style={{ maxWidth: 320, margin: "0 auto 20px" }}>
                <div className="premium-item">
                  <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                  Monthly livestream to fix your positioning
                </div>
                <div className="premium-item">
                  <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                  Replays, breakdowns, frameworks, &amp; tools
                </div>
                <div className="premium-item">
                  <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                  Brand-operator guidance
                </div>
                <div className="premium-item">
                  <div className="premium-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
                  Full access to Differ w. Amanda Sabreah
                </div>
              </div>
              <button className="premium-buy" onClick={() => window.open("https://differ.so", "_blank")}>
                Join the War Room — $50/mo
              </button>
              <div className="premium-price">Cancel anytime</div>
            </div>
          </div>

          <div className="foot">
            Built by <a href="https://differ.so" target="_blank" rel="noopener">Differ</a>
          </div>
        </div>
      )}
    </div>
  );
}
