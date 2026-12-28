import { useEffect, useRef, useState } from "react";
import WinterBackground from "./WinterBackground";
import Cat from "./Cat";
import Pizza from "./Pizza";
import Pokeball from "./Pokeball";
import "./Birthday.css";

const SCENE_FADE_MS = 700;
const CELEBRATE_MS = 2600;
const CONFETTI_COLORS = ["#79C9AC", "#F4E6CB", "#E0EDF5", "#E58A3A", "#F2C14E", "#9BB8E0"];

// Fixed confetti layout (pseudo-random but stable, keeps render pure).
const CONFETTI = Array.from({ length: 36 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180;
  const spread = 60 + ((i * 53) % 110);
  return {
    x: `${Math.round(Math.cos(a) * spread * 1.4)}px`,
    up: `${-70 - ((i * 37) % 90)}px`,
    down: `${120 + ((i * 29) % 120)}px`,
    r: `${((i * 97) % 540) - 270}deg`,
    d: `${1.7 + ((i * 7) % 8) / 10}s`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    round: i % 3 === 0,
  };
});

const TEXT = {
  en: {
    pageTitle: "Happy Birthday, KaiKai!",
    title: "Happy 29th Birthday, KaiKai!",
    sub: "A little surprise from far away.",
    openSurprise: "Open your surprise",
    pizzaHeading: "Who needs a birthday cake when there’s pizza?",
    wish: "Make a wish!",
    hintDone: "Your wish is on its way.",
    hint: "Tap the candles to blow them out.",
    wild: "A wild birthday wish appeared!",
    openCard: "Open your card",
    card: [
      "I’m really glad our paths crossed, and I hope this new chapter brings you lots of happiness, wonderful moments and new adventures. And of course, lots of delicious food that you can enjoy together with me. 😉",
      "May your year be filled with delicious pizza, plenty of time with Gomi, many more Pokémon crafts and lots of fish on the end of your line.",
      "I hope this little surprise puts a smile on your face.",
    ],
    enjoy: "Enjoy your special day!",
    cat: "A small ginger cat with a white belly and a winter scarf",
    pizza: "A birthday pizza with candles shaped like 2 and 9",
    candleBlow: (n) => `Blow out the ${n} candle`,
    candleOut: (n) => `The ${n} candle is blown out`,
    ballOpen: "The ball is open",
    ballHidden: "Something round is hiding in the snow",
  },
  zh: {
    pageTitle: "开开，生日快乐！",
    title: "开开，29\u2060岁生日快乐！", // word joiner keeps "29岁" on one line
    sub: "来自远方的一份小惊喜。",
    openSurprise: "打开这份小惊喜",
    pizzaHeading: "有了披萨，谁还需要生日蛋糕呢？",
    wish: "许个愿吧！",
    hintDone: "你的愿望已经出发啦！",
    hint: "轻点蜡烛，就能吹灭啦！",
    wild: "野生的生日祝福出现了！",
    openCard: "打开贺卡",
    card: [
      "真的很开心能认识你。希望新的一岁能带给你满满的幸福、美好的时光和新的冒险。当然，还有很多可以和我一起享用的美食。😉",
      "愿你在新的一岁里，吃到更多美味的披萨，有更多时间陪伴Gomi，制作更多宝可梦手工，还能钓到好多好多鱼。",
      "希望这个小惊喜能让你开心一笑。",
    ],
    enjoy: "祝你度过美好的一天！",
    cat: "一只白肚皮的小橘猫，戴着一条围巾",
    pizza: "一张生日披萨，上面插着两根数字蜡烛，分别是2和9。",
    candleBlow: (n) => `吹灭数字“${n}”的蜡烛`,
    candleOut: (n) => `数字“${n}”的蜡烛已经吹灭了`,
    ballOpen: "球已经打开了",
    ballHidden: "雪里藏着一个圆圆的东西",
  },
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Birthday() {
  const [lang, setLang] = useState(null);
  const [scene, setScene] = useState(-1); // -1 = language choice
  const [leaving, setLeaving] = useState(false);
  const [lit, setLit] = useState([true, true]);
  const [celebrating, setCelebrating] = useState(false);
  const [ballOpen, setBallOpen] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, prefersReducedMotion() ? 0 : ms));
  };

  const goTo = (next) => {
    if (leaving) return;
    setLeaving(true);
    later(() => {
      setScene(next);
      setLeaving(false);
      window.scrollTo(0, 0);
    }, SCENE_FADE_MS);
  };

  const blow = (i) => {
    if (!lit[i]) return;
    const next = lit.map((on, j) => (j === i ? false : on));
    setLit(next);
    if (!next.some(Boolean)) {
      setCelebrating(true);
      later(() => setCelebrating(false), CELEBRATE_MS);
    }
  };

  const chooseLang = (l) => {
    if (leaving) return;
    setLang(l);
    goTo(0);
  };

  const t = TEXT[lang ?? "en"];
  const wishMade = !lit[0] && !lit[1];
  const sceneClass = (name) => `scene scene--${name} ${leaving ? "is-leaving" : ""}`;

  return (
    <div className="bday" lang={lang === "zh" ? "zh-CN" : "en"}>
      <title>{lang ? t.pageTitle : "Happy Birthday, KaiKai! · 生日快乐！"}</title>
      <meta name="robots" content="noindex, nofollow" />

      <WinterBackground />

      <main className="bday-content">
        {scene === -1 && (
          <section className={sceneClass("intro")} aria-labelledby="bday-lang-title">
            <div className="intro-copy">
              <h1 id="bday-lang-title" className="bday-title reveal" style={{ "--delay": "0.3s" }}>
                <span lang="en">Choose your language</span>
                <br />
                <span lang="zh-CN">请选择语言</span>
              </h1>
              <div className="lang-choice reveal" style={{ "--delay": "0.9s" }}>
                <button type="button" className="bday-btn" lang="en" onClick={() => chooseLang("en")}>
                  English
                </button>
                <button type="button" className="bday-btn" lang="zh-CN" onClick={() => chooseLang("zh")}>
                  中文
                </button>
              </div>
            </div>
            <div className="intro-cat reveal" style={{ "--delay": "1.2s" }}>
              <Cat label={t.cat} />
            </div>
          </section>
        )}

        {scene === 0 && (
          <section className={sceneClass("intro")} aria-labelledby="bday-intro-title">
            <div className="intro-copy">
              <h1 id="bday-intro-title" className="bday-title reveal" style={{ "--delay": "0.4s" }}>
                {t.title}
              </h1>
              <p className="bday-sub reveal" style={{ "--delay": "1.1s" }}>
                {t.sub}
              </p>
              <button type="button" className="bday-btn reveal" style={{ "--delay": "1.9s" }} onClick={() => goTo(1)}>
                {t.openSurprise}
              </button>
            </div>
            <div className="intro-cat reveal" style={{ "--delay": "1.4s" }}>
              <Cat label={t.cat} />
            </div>
          </section>
        )}

        {scene === 1 && (
          <section className={sceneClass("pizza")} aria-labelledby="bday-pizza-title">
            <div className="pizza-copy">
              <h2 id="bday-pizza-title" className="bday-heading reveal" style={{ "--delay": "0.2s" }}>
                {t.pizzaHeading}
              </h2>
              <p className="bday-wish reveal" style={{ "--delay": "0.7s" }}>
                {t.wish}
              </p>
              <p className="bday-hint reveal" style={{ "--delay": "1.4s" }} aria-live="polite">
                {wishMade ? t.hintDone : t.hint}
              </p>
              {ballOpen && (
                <p className="wild-wish" role="status">
                  {/* typewriter target = real text width (differs per language and font) */}
                  <span
                    ref={(el) => el?.style.setProperty("--type-w", `${el.scrollWidth}px`)}
                    style={{ "--chars": [...t.wild].length }}
                  >
                    {t.wild}
                  </span>
                </p>
              )}
              {wishMade && (
                <button type="button" className="bday-btn bday-btn--late" onClick={() => goTo(2)}>
                  {t.openCard}
                </button>
              )}
            </div>

            <div className="pizza-stage reveal" style={{ "--delay": "0.4s" }}>
              <Pizza t={t} lit={lit} onBlow={blow} />
              <div className="pizza-cat">
                <Cat label={t.cat} look="left" happy={celebrating} />
              </div>
              <Pokeball t={t} open={ballOpen} onOpen={() => setBallOpen(true)} />
              {wishMade && (
                <div className="confetti" aria-hidden="true">
                  {CONFETTI.map((c, i) => (
                    <span
                      key={i}
                      className={c.round ? "confetti-piece is-round" : "confetti-piece"}
                      style={{
                        "--x": c.x,
                        "--up": c.up,
                        "--down": c.down,
                        "--r": c.r,
                        "--d": c.d,
                        background: c.color,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {scene === 2 && (
          <section className={sceneClass("card")} aria-labelledby="bday-card-title">
            <div className="card-wrap">
              <article className="bday-card">
                <svg className="card-flake" viewBox="0 0 40 40" aria-hidden="true">
                  <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
                    <path d="M20 3 V37 M5.3 11.5 L34.7 28.5 M5.3 28.5 L34.7 11.5" />
                    <path d="M15 6 L20 10 L25 6 M15 34 L20 30 L25 34 M4.5 17 L10 18.5 L8 13 M35.5 23 L30 21.5 L32 27 M4.5 23 L10 21.5 L8 27 M35.5 17 L30 18.5 L32 13" />
                  </g>
                </svg>
                <h2 id="bday-card-title" className="card-title">{t.title}</h2>
                <CardIcons />
                {t.card.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="card-enjoy">{t.enjoy}</p>
                <p className="card-sign">– Milan</p>
              </article>
              <div className="card-cat">
                <Cat label={t.cat} />
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

// Small line icons: pizza slice, paw, ball, snowflake.
function CardIcons() {
  return (
    <div className="card-icons" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M4 5 Q12 1 20 5 L12 22 Z" />
        <path d="M5.5 8 Q12 5 18.5 8" />
        <circle cx="11" cy="11" r="1.4" />
        <circle cx="14" cy="15" r="1.2" />
      </svg>
      <svg viewBox="0 0 24 24">
        <ellipse cx="12" cy="16" rx="4.5" ry="3.8" />
        <circle cx="6.5" cy="10.5" r="1.8" />
        <circle cx="10" cy="7" r="1.8" />
        <circle cx="14" cy="7" r="1.8" />
        <circle cx="17.5" cy="10.5" r="1.8" />
      </svg>
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12 H9 M15 12 H20.5" />
        <circle cx="12" cy="12" r="2.6" />
      </svg>
      <svg viewBox="0 0 24 24">
        <path d="M12 3 V21 M4.2 7.5 L19.8 16.5 M4.2 16.5 L19.8 7.5" />
        <path d="M9.5 4.5 L12 6.5 L14.5 4.5 M9.5 19.5 L12 17.5 L14.5 19.5" />
      </svg>
    </div>
  );
}
