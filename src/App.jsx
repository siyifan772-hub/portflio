import { useEffect, useRef, useState } from 'react'
import TechText from './TechText'
import FolderFloat from './FolderFloat'
import ParticleText from './ParticleText'
import FlipCard from './FlipCard'
import SpecularButton from './SpecularButton'
import AnimatedContent from './AnimatedContent'
import TargetCursor from './TargetCursor'
import PatternWaves from './PatternWaves'

const PROFILE = {
  name: '司一帆',
  enName: 'SI YIFAN',
  role: 'UI / 视觉设计师',
  phone: '13371501583',
  email: '13371501583@163.com',
  wechat: 'syifffffffan_mn',
  base: '中国 · 济南',
  education: '山东工艺美术学院 · 视觉传达设计（国家一级学科）',
}

const NAV = [
  { id: 'home', label: '首页', en: 'HOME' },
  { id: 'about', label: '关于', en: 'ABOUT' },
  { id: 'work', label: '作品', en: 'WORK' },
  { id: 'contact', label: '联系', en: 'CONTACT' },
]

const PROJECTS = [
  {
    no: '01',
    title: '火崽崽暑期活动',
    en: 'HUO ZAI ZAI · SUMMER EVENT',
    tag: '营销视觉 / IP 运营',
    company: '快手',
    year: '2026',
    images: [
      './images/projects/huozai-1.jpg',
      './images/projects/huozai-2.jpg',
      './images/projects/huozai-3.jpg',
    ],
    gallery: Array.from({ length: 19 }, (_, i) => `./images/projects/huozai-waterfall-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '打造高质感 IP 皮肤视觉体系，以多巴胺配色与 3D / Q 版形象构建沉浸式暑期活动体验。',
    color: '#55cdf2',
  },
  {
    no: '02',
    title: '亲密关系主题换肤',
    en: 'INTIMACY · SKIN SYSTEM',
    tag: '营销设计 / 0—1 改版',
    company: '快手',
    year: '2026',
    images: [
      './images/projects/intimacy-1.jpg',
      './images/projects/intimacy-2.png',
      './images/projects/intimacy-3.jpg',
    ],
    gallery: Array.from({ length: 12 }, (_, i) => `./images/projects/intimacy-full-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '从 0 到 1 完成换装类 UI 改版，将游戏少女美学注入主题视觉，拓宽用户审美边界。',
    color: '#fb4f96',
  },
  {
    no: '03',
    title: '秋日活动运营',
    en: 'AUTUMN CAMPAIGN',
    tag: '活动主视觉',
    company: '快手',
    year: '2026',
    images: [
      './images/projects/autumn-1.jpg',
      './images/projects/autumn-2.png',
    ],
    gallery: Array.from({ length: 5 }, (_, i) => `./images/projects/autumn-full-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '打造松弛治愈的秋日主题视觉体系，串联内容创作与社交分享的完整传播链路。',
    color: '#f0a04b',
  },
  {
    no: '04',
    title: '京东双旦活动',
    en: 'JD · DOUBLE FESTIVAL',
    tag: '电商营销 / 节日大促',
    company: '京东',
    year: '2025',
    images: [
      './images/projects/jd-christmas-1.jpg',
      './images/projects/jd-christmas-2.jpg',
    ],
    gallery: Array.from({ length: 10 }, (_, i) => `./images/projects/jd-christmas-full-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '围绕节日氛围与福利信息动线，构建从感知、参与到转化的高效活动视觉链路。',
    color: '#7aa2ff',
  },
  {
    no: '05',
    title: 'AI 商品视觉生产 Agent',
    en: 'AI VISUAL AGENT',
    tag: '产品设计 / AIGC',
    company: '京东',
    year: '2026',
    images: [
      './images/projects/ai-agent-1.webp',
      './images/projects/ai-agent-2.webp',
    ],
    gallery: Array.from({ length: 10 }, (_, i) => `./images/projects/ai-agent-full-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '聚焦商品生图链路智能化，将重复视觉需求转化为可配置、可复用的生产流程。',
    color: '#8ce0c0',
  },
  {
    no: '06',
    title: '京东甄选滋补季',
    en: 'JD · NOURISHING SEASON',
    tag: '电商营销 / 主题视觉',
    company: '京东',
    year: '2025',
    images: [
      './images/projects/jd-nourish.jpg',
    ],
    gallery: Array.from({ length: 2 }, (_, i) => `./images/projects/jd-nourish-full-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '以温暖治愈的 3D 食品形象构建滋补季主视觉，让健康好物在节日场景中更有温度。',
    color: '#f7c873',
  },
  {
    no: '07',
    title: '小猪民宿 APP',
    en: 'XIAOZHU HOMESTAY APP',
    tag: 'APP 界面 / 运营设计',
    company: '个人项目',
    year: '2025',
    images: [
      './images/projects/airbnb-1.jpg',
      './images/projects/airbnb-2.jpg',
      './images/projects/airbnb-3.jpg',
      './images/projects/airbnb-4.jpg',
    ],
    gallery: Array.from({ length: 7 }, (_, i) => `./images/projects/airbnb-full-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '以清晰的视觉层级与温暖的品牌语言，重塑民宿预订场景下的信息浏览体验。',
    color: '#f2e9dc',
  },
  {
    no: '08',
    title: '其他设计',
    en: 'MORE SELECTED WORKS',
    tag: '综合视觉 / 其他',
    company: '个人项目',
    year: '2025 — 2026',
    images: [
      './images/projects/other-design.png',
    ],
    gallery: Array.from({ length: 6 }, (_, i) => `./images/projects/other-design-full-${String(i + 1).padStart(2, '0')}.webp`),
    desc: '零散却用心的视觉练习与商业探索，记录每一次对色彩、角色与叙事的大胆尝试。',
    color: '#b9e77a',
  },
]

const EXPERIENCE = [
  {
    period: '2026.05 — 2026.11',
    role: '视觉设计实习生',
    org: '快手 · 生产社交产品部',
    note: '负责日常视觉设计项目，覆盖需求沟通、方案策划、视觉创意与 AIGC 素材迭代，累计完成多项线上互动项目。',
    current: true,
  },
  {
    period: '2025.11 — 2026.05',
    role: '视觉设计实习生',
    org: '京东 · 营销运营部',
    note: '独立负责商业设计项目全流程，涵盖双旦活动、AI 商品视觉生产 Agent 等，熟练使用 AIGC 工具辅助创意探索。',
  },
]

const AWARDS = [
  '东方设计奖 · 全国高校创新设计大赛 二等奖',
  '米兰设计周 · 中国高校设计学科优秀作品展 三等奖',
  '中国中小学生绘画大赛 银奖',
]

const SKILLS = ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Blender', '剪映', 'ChatGPT']

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useActiveNav() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    let ticking = false
    const update = () => {
      const marker = window.scrollY + window.innerHeight * 0.38
      let current = 'home'
      NAV.forEach((n) => {
        const el = document.getElementById(n.id)
        if (el && el.offsetTop <= marker) current = n.id
      })
      setActive(current)
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

function Monogram() {
  return (
    <span className="monogram" aria-hidden="true">
      <span>S</span>
      <span className="monogram-dot" />
      <span>Y</span>
    </span>
  )
}

function goTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function GlowButton({
  children,
  className = '',
  size = 'md',
  radius = 100,
  tint = '#ffffff',
  tintOpacity = 0.05,
  textColor = '#f2f3f5',
  lineColor = '#55cdf2',
  baseColor = '#2b3138',
  onClick,
  ...rest
}) {
  return (
    <SpecularButton
      size={size}
      radius={radius}
      tint={tint}
      tintOpacity={tintOpacity}
      textColor={textColor}
      lineColor={lineColor}
      baseColor={baseColor}
      intensity={1}
      idleIntensity={0.42}
      shineSize={12}
      shineFade={40}
      thickness={1.3}
      glow={1}
      followMouse
      proximity={260}
      className={`cursor-target ${className}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </SpecularButton>
  )
}

function Header({ active, scrolled }) {
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner shell">
        <a className="brand cursor-target" href="#home" aria-label="返回首页" data-cursor-label="HOME">
          <Monogram />
          <span className="brand-text">
            <strong>司一帆</strong>
            <small>VISUAL DESIGNER</small>
          </span>
        </a>
        <nav className="nav" aria-label="主导航">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link cursor-target ${active === item.id ? 'is-active' : ''}`}
              data-cursor-label={item.en}
            >
              <span className="nav-cn">{item.label}</span>
              <span className="nav-en">{item.en}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-waves-layer" aria-hidden="true">
        <PatternWaves
          preset="silk"
          pattern="dot"
          wave="silk"
          color="#55cdf2"
          backgroundColor="transparent"
          spacing={10}
          markSize={0.86}
          depth={0.95}
          shine={1}
          contrast={1.35}
          speed={0.22}
          scale={1.25}
          direction={20}
          opacity={0.52}
          fade="edges"
          fadeSize={0.16}
          interactive
          cursorSize={85}
          cursorStrength={0.7}
        />
      </div>
      <div className="hero-overlay" />

      <div className="cover-stage" aria-hidden="true">
        <div className="folder folder-back">
          <span className="folder-tab" />
          <small>5</small>
        </div>
        <div className="folder folder-mid">
          <span className="folder-tab" />
          <em>設計<sup>®</sup></em>
          <small>Design</small>
        </div>
        <div className="folder-interactive">
          <FolderFloat
            items={['全链路视觉设计师', '京东实习', '快手实习']}
            label="档案"
            sublabel="3 项经历"
            trigger="hover"
            closeOnSelect
            physics
            drift={0.4}
            folderColor="#2e9bcd"
            frontColor="#55cdf2"
            paperColor="#eaf8ff"
            itemColor="#f4fbff"
            itemTextColor="#0c3a58"
            labelColor="#0c3a58"
            width={244}
            height={176}
            radius={9}
            spread={215}
            lift={30}
            tilt={7}
            flapAngle={32}
            restAngle={14}
            openDuration={520}
            stagger={55}
            bounce={0.35}
          />
        </div>
      </div>

      <div className="hero-content shell">
        <div className="cover-title-tech" data-reveal>
          <TechText
            text="Design Portfolio"
            fontFamily="'Playfair Display', Georgia, serif"
            fontWeight={500}
            fontSize={190}
            letterSpacing={-0.05}
            align="left"
            color="#55cdf2"
            accentColor="#fb4f96"
            reveal="letter"
            reach={220}
            softness={0.7}
            dashLength={4}
            dashGap={2}
            strokeWidth={1.5}
            specks={15}
            selection
            labels
            draggable
            bounce={0.4}
            sweep
            speed={1}
            clickKick
            intro="none"
            guides={false}
          />
        </div>

        <div className="cover-cn-row" data-reveal>
          <span className="cover-cn-left"><i>+</i>视觉设计</span>
          <div className="cover-cn-right">
            <div className="cover-particle">
              <ParticleText
                text="司一帆"
                particleSize={2.2}
                density={4}
                color="#55cdf2"
                highlightColor="#fb4f96"
                highlightMode="motion"
                shape="circle"
                intro="gather"
                scatter={160}
                gatherDuration={1500}
                stagger={360}
                trigger="hover"
                clickBurst
                burstStrength={1}
                pointerRepel={38}
                repelRadius={110}
                idleDrift={0.6}
                fontSize="clamp(38px, 4.8vw, 78px)"
                fontWeight={900}
                fontFamily="'Noto Sans SC', sans-serif"
                glow
              />
            </div>
            <div className="cover-particle">
              <ParticleText
                text="作品集"
                particleSize={2.2}
                density={4}
                color="#55cdf2"
                highlightColor="#fb4f96"
                highlightMode="motion"
                shape="circle"
                intro="gather"
                scatter={160}
                gatherDuration={1700}
                stagger={420}
                trigger="hover"
                clickBurst
                burstStrength={1}
                pointerRepel={38}
                repelRadius={110}
                idleDrift={0.6}
                fontSize="clamp(38px, 4.8vw, 78px)"
                fontWeight={900}
                fontFamily="'Noto Sans SC', sans-serif"
                glow
              />
            </div>
          </div>
        </div>

        <div className="cover-bottom">
          <div className="cover-stamp" data-reveal>
            <span>贰零</span>
            <span>贰柒<sup>+</sup></span>
          </div>

          <div className="cover-info" data-reveal>
            <div className="cover-info-lead">
              <GlowButton className="cover-info-tag" size="sm" radius={100} tint="#55cdf2" tintOpacity={0.96} textColor="#04121a" lineColor="#ffffff" onClick={() => goTo('about')}>
                求职者：司一帆
              </GlowButton>
              <span className="cover-info-sub">27 届 · UI Visual Designer</span>
            </div>
            <div className="cover-info-item">
              <span className="cover-info-en">Brand design</span>
              <span className="cover-info-cn"><i />品牌设计</span>
            </div>
            <div className="cover-info-item">
              <span className="cover-info-en">Poster design</span>
              <span className="cover-info-cn"><i />海报设计</span>
            </div>
            <div className="cover-info-item">
              <span className="cover-info-en">Fonts design</span>
              <span className="cover-info-cn"><i />字体设计</span>
            </div>
            <div className="cover-info-item">
              <span className="cover-info-en">Illustration</span>
              <span className="cover-info-cn"><i />插画设计</span>
            </div>
          </div>

          <div className="cover-actions" data-reveal>
            <GlowButton className="cover-btn" size="md" radius={100} tint="#55cdf2" tintOpacity={0.96} textColor="#04121a" lineColor="#ffffff" onClick={() => goTo('work')}>
              <span>查看作品</span><span>↘</span>
            </GlowButton>
            <GlowButton className="cover-btn cover-btn-outline" size="md" radius={100} onClick={() => goTo('contact')}>
              <span>联系我</span><span>→</span>
            </GlowButton>
          </div>
        </div>
      </div>

      <div className="cover-rule" />

      <div className="hero-scroll" aria-hidden="true">
        <span className="scroll-track"><i /></span>
      </div>
    </section>
  )
}

function Stat({ value, unit, label }) {
  return (
    <div className="stat">
      <div className="stat-value">
        {value}<span>{unit}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

function About() {
  const [showBack, setShowBack] = useState(false)

  return (
    <section className="section about" id="about">
      <div className="section-waves" aria-hidden="true">
        <PatternWaves
          preset="pond"
          pattern="dot"
          wave="ripple"
          color="#55cdf2"
          backgroundColor="transparent"
          spacing={11}
          markSize={0.65}
          depth={0.55}
          shine={1.1}
          contrast={1.25}
          speed={0.16}
          scale={1.4}
          direction={35}
          opacity={0.28}
          fade="center"
          fadeSize={0.55}
          interactive
          cursorSize={70}
          cursorStrength={0.45}
        />
      </div>
      <div className="shell">
        {/* header row */}
        <AnimatedContent className="ab-header" distance={60} duration={0.75} blur={6} stagger={0.12}>
          <div className="ab-title-wrap">
            <span className="ab-cross cross-1">+</span>
            <span className="ab-cross cross-2">+</span>
            <h2 className="ab-title">About me</h2>
            <span className="ab-cross cross-3">+</span>
            <span className="ab-cross cross-4">✳</span>
          </div>
          <div className="ab-head-contact">
            <div className="ab-hc-item">
              <span className="ab-hc-label">站酷 / 小红书账号</span>
              <span className="ab-hc-value">司一帆爱设计</span>
            </div>
            <div className="ab-hc-item">
              <span className="ab-hc-label">Email</span>
              <a className="ab-hc-value" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
          </div>
        </AnimatedContent>

        {/* main grid */}
        <AnimatedContent className="ab-main" distance={70} duration={0.8} blur={8} stagger={0.16}>
          <div className="ab-left">
            <GlowButton className="ab-name-tag" size="sm" radius={100} tint="#55cdf2" tintOpacity={0.96} textColor="#04121a" lineColor="#ffffff" onClick={() => goTo('about')}>
              {PROFILE.name}
            </GlowButton>

            <div className="ab-facts">
              <p>27 届应届生</p>
              <p>{PROFILE.base}</p>
              <p>{PROFILE.education}</p>
            </div>

            <div className="ab-jobline">
              <span>求职意向：UI / 视觉设计师</span>
              <span>邮箱：{PROFILE.email}</span>
              <span>电话：{PROFILE.phone}</span>
            </div>

            <div className="ab-tools">
              {['PS', 'AI', 'AE', 'C4D', 'FIGMA'].map((t) => (
                <GlowButton key={t} className="ab-tool" size="sm" radius={100} tint="#55cdf2" tintOpacity={0.96} textColor="#04121a" lineColor="#ffffff" onClick={() => goTo('work')}>
                  {t}
                </GlowButton>
              ))}
            </div>

            <GlowButton className="ab-work-label" size="sm" radius={100} tint="#55cdf2" tintOpacity={0.96} textColor="#04121a" lineColor="#ffffff" onClick={() => goTo('about')}>
              工作经历
            </GlowButton>
            <div className="ab-work-list">
              {EXPERIENCE.map((item, idx) => (
                <div className="ab-work" key={item.org}>
                  <span className="ab-work-dot">●</span>
                  <div className="ab-work-body">
                    <div className="ab-work-title">
                      {item.org} <i>|</i> {item.role} <i>|</i> {item.period}
                    </div>
                    <p>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="ab-awards">
              <span className="ab-awards-label">获奖经历</span>
              {AWARDS.map((a) => <span className="ab-award" key={a}>{a}</span>)}
            </div>
          </div>

          <div className="ab-right">
            <div className="ab-deco-cross dc-1">+</div>
            <div className="ab-deco-cross dc-2">+</div>
            <div className="ab-deco-cross dc-3">+</div>
            <div className="ab-deco-cross dc-4">✳</div>
            <div className="ab-deco-cross dc-5">+</div>

            <div className="ab-photo-stack">
              <div className="ab-photo-paper" aria-hidden="true" />
              <div className="ab-photo-pink" aria-hidden="true" />
              <div className="ab-card-slot cursor-target" data-cursor-label="翻面">
                <FlipCard
                  front={
                    <div className="flip-front">
                      <div className="flip-front-photo">
                        <img src="./images/portrait.jpg" alt="司一帆个人照片" />
                      </div>
                      <div className="flip-front-caption">
                        <span>SI YIFAN</span>
                        <span className="flip-front-heart">✳</span>
                      </div>
                    </div>
                  }
                  back={
                    <div className="flip-back">
                      <div className="flip-back-head">
                        <span>DESIGNER ID</span>
                        <span>NO.001</span>
                      </div>
                      <div className="flip-back-portrait">
                        <img src="./images/portrait.jpg" alt="" />
                      </div>
                      <div className="flip-back-name">视觉设计师司一帆</div>
                      <div className="flip-back-role">UI / VISUAL DESIGNER · 27届应届生</div>
                      <div className="flip-back-line" />
                      <div className="flip-back-field">
                        <span className="flip-back-label">微信号 / WECHAT</span>
                        <span className="flip-back-value">syifffffffan_mn</span>
                      </div>
                      <div className="flip-back-foot">
                        <span>山东工艺美术学院</span>
                        <span className="flip-back-barcode" aria-hidden="true" />
                      </div>
                    </div>
                  }
                  axis="y"
                  flipOnClick
                  draggable
                  tilt
                  tiltMax={10}
                  glare
                  glareOpacity={0.18}
                  hoverScale={1.03}
                  perspective={1100}
                  stiffness={170}
                  damping={20}
                  width={300}
                  height={390}
                  radius={6}
                  background="#ffffff"
                  color="#0a0a0a"
                  shadow
                  shadowColor="#000000"
                  shadowOpacity={0.55}
                  ariaLabel="翻转司一帆的自我介绍卡片"
                  onFlipChange={setShowBack}
                />
              </div>
              <div className="ab-photo-blue" aria-hidden="true">
                <span>司一帆</span>
                <span className="ab-blue-script">pick me!</span>
              </div>
            </div>
            <div className="ab-hint">
              {showBack ? '再点一次返回 · 可拖动翻转' : '点击翻面 · 拖动或移动鼠标体验'}
            </div>
          </div>
        </AnimatedContent>

        {/* stats strip */}
        <AnimatedContent className="ab-stats" distance={50} duration={0.7} blur={5} stagger={0.1}>
          <Stat value="10" unit="+" label="线上项目实践" />
          <Stat value="02" unit="" label="大厂实习经历" />
          <Stat value="03" unit="" label="设计奖项" />
          <Stat value="01" unit="" label="国家一级学科" />
        </AnimatedContent>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, onOpen }) {
  const images = project.images || []
  const slot = (i, fallback) => images[i] || images[0] || fallback
  return (
    <article
      className="pfolder-card"
      style={{ '--delay': `${(index % 4) * 80}ms`, '--folder': project.color }}
    >
      <button
        type="button"
        className="pfolder-hit cursor-target"
        onClick={onOpen}
        aria-label={`打开文件夹查看 ${project.title}`}
        data-cursor-label="打开项目"
      >
        <div className="pfolder-stack" aria-hidden="true">
          <div className="pfolder-back" />
          <div className="pfolder-front">
            <span className="pfolder-tab" />
            <div className={`pfolder-collage ${images.length === 1 ? 'is-single' : images.length === 2 ? 'is-double' : ''}`}>
              <img className="pfolder-img pfolder-img-a" src={slot(0)} alt="" loading="lazy" />
              <img className="pfolder-img pfolder-img-b" src={slot(1, slot(0))} alt="" loading="lazy" />
              <img className="pfolder-img pfolder-img-c" src={slot(2, slot(0))} alt="" loading="lazy" />
              <span className="pfolder-sticker">{project.no}</span>
            </div>
          </div>
        </div>
        <div className="pfolder-info">
          <h3>{project.title}</h3>
          <div className="pfolder-en">{project.en}</div>
          <div className="pfolder-tags">
            <span>{project.tag}</span><i>·</i><span>{project.company}</span><i>·</i><span>{project.year}</span>
          </div>
          <p>{project.desc}</p>
          <span className="pfolder-open">打开文件夹查看内容 ↗</span>
        </div>
      </button>
    </article>
  )
}

function ProjectDetail({ project, onClose, nextProject, onNext }) {
  const [viewIndex, setViewIndex] = useState(1)
  const scrollRef = useRef(null)
  const images = project.gallery || project.images || []

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    const next = max > 0 ? Math.min(images.length, Math.max(1, Math.round((el.scrollTop / max) * (images.length - 1)) + 1)) : 1
    setViewIndex(next)
  }

  return (
    <div className="pdetail-overlay" role="presentation" onClick={onClose}>
      <div
        className="pdetail"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} 作品内容`}
        style={{ '--folder': project.color }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="pdetail-topbar">
          <GlowButton className="pdetail-back" size="sm" radius={100} onClick={onClose}>
            <span>←</span><span>返回项目展示</span>
          </GlowButton>
          <div className="pdetail-heading">
            <span className="pdetail-title">{project.title}</span>
            <span className="pdetail-sub">{project.en}　·　{project.tag}　·　{project.year}</span>
          </div>
          <div className="pdetail-tools">
            <span className="pdetail-count">
              {String(viewIndex).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <GlowButton className="pdetail-close" size="sm" radius={100} onClick={onClose} aria-label="关闭作品详情">
              ✕
            </GlowButton>
          </div>
        </header>

        <div className="pdetail-scroll" ref={scrollRef} onScroll={onScroll}>
          <div className="pdetail-canvas">
            {images.map((src, i) => (
              <figure className="pdetail-sheet" key={`${src}-${i}`} style={{ '--i': i }}>
                <img src={src} alt={`${project.title} 作品图 ${i + 1}`} loading="lazy" />
                <figcaption>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span>{project.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="pdetail-end">
            <span className="pdetail-end-note">
              已浏览全部 {images.length} 页 · {project.company} × {project.title}
            </span>
            <div className="pdetail-end-actions">
              <GlowButton className="pdetail-end-back" size="sm" radius={100} onClick={onClose}>
                返回项目展示
              </GlowButton>
              <GlowButton
                className="pdetail-end-next"
                size="sm"
                radius={100}
                tint="#55cdf2"
                tintOpacity={0.95}
                textColor="#04121a"
                lineColor="#ffffff"
                onClick={onNext}
              >
                下一个：{nextProject.title} →
              </GlowButton>
            </div>
          </div>
          <div className="pdetail-badge">DESIGN BY SI YIFAN</div>
        </div>
      </div>
    </div>
  )
}

function Work() {
  const [activeProject, setActiveProject] = useState(null)
  const closeProject = () => setActiveProject(null)
  const activeIndex = PROJECTS.findIndex((p) => p.no === activeProject?.no)
  const nextProject = activeIndex >= 0 ? PROJECTS[(activeIndex + 1) % PROJECTS.length] : null

  return (
    <section className="section work" id="work">
      <div className="section-waves" aria-hidden="true">
        <PatternWaves
          preset="mesh"
          pattern="plus"
          wave="silk"
          color="#55cdf2"
          backgroundColor="transparent"
          spacing={14}
          markSize={0.62}
          depth={0.8}
          shine={0.9}
          contrast={1.4}
          speed={0.14}
          scale={1.3}
          direction={325}
          opacity={0.26}
          fade="edges"
          fadeSize={0.2}
          interactive
          cursorSize={70}
          cursorStrength={0.5}
        />
      </div>
      <div className="shell">
        <AnimatedContent className="section-head" distance={60} duration={0.75} blur={6} stagger={0.1}>
          <div className="section-index">02 / SELECTED WORK</div>
          <div className="section-heading">
            <h2>精选项目</h2>
            <p>从活动运营到 AI 视觉生产，记录每一次完整的设计思考。</p>
          </div>
          <div className="section-aside">08 PROJECTS<br />2025 — 2026</div>
        </AnimatedContent>

        <AnimatedContent className="pfolder-grid" distance={80} duration={0.85} blur={8} stagger={0.09}>
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.no} project={p} index={i} onOpen={() => setActiveProject(p)} />
          ))}
        </AnimatedContent>

        <AnimatedContent className="work-note" distance={40} duration={0.7} blur={4} stagger={0.08}>
          <span>MORE CASES COMING SOON</span>
          <span className="work-note-line" />
          <span>更多完整案例整理中</span>
        </AnimatedContent>
      </div>

      {activeProject && (
        <ProjectDetail
          key={activeProject.no}
          project={activeProject}
          onClose={closeProject}
          nextProject={nextProject}
          onNext={() => setActiveProject(nextProject)}
        />
      )}
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState('')
  const [folderOpen, setFolderOpen] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  const copy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      setTimeout(() => setCopied(''), 1800)
    } catch {
      setCopied('')
    }
  }

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setPointer({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    })
  }

  const notes = [
    { label: `电话 · ${PROFILE.phone}`, value: 'phone' },
    { label: `微信 · ${PROFILE.wechat}`, value: 'wechat' },
    { label: `邮箱 · ${PROFILE.email}`, value: 'email' },
    { label: '更多作品 ↗', value: 'work' },
  ]

  const onNoteSelect = (value) => {
    if (value === 'work') {
      goTo('work')
      return
    }
    copy(PROFILE[value], value)
  }

  return (
    <section
      className="section ty"
      id="contact"
      onMouseMove={onMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      style={{ '--mx': pointer.x, '--my': pointer.y }}
    >
      <div className="ty-pattern-layer" aria-hidden="true">
        <PatternWaves
          preset="mesh"
          color="#55cdf2"
          backgroundColor="transparent"
          pattern="glyph"
          spacing={11}
          markSize={0.7}
          depth={0.75}
          shine={1}
          contrast={1.45}
          speed={0.15}
          scale={1.35}
          direction={203}
          opacity={0.5}
          fade="edges"
          fadeSize={0.1}
          interactive
          cursorSize={70}
          cursorStrength={0.6}
        />
      </div>

      <div className="shell ty-inner">
        <div className="ty-head" data-reveal>
          <h2 className="ty-thank">
            <span className="ty-thank-en">Tha<span className="ty-pink-block">n</span>k You</span>
            <span className="ty-thank-cn">感谢观<span className="ty-pink-block">看</span></span>
          </h2>
        </div>

        <div className="ty-stage">
          <div className="ty-side ty-side-left" data-reveal>
            <div className="ty-role-stack">
              <GlowButton className="ty-role-main" size="sm" radius={100} tint="#55cdf2" tintOpacity={0.96} textColor="#04121a" lineColor="#ffffff" onClick={() => goTo('about')}>
                求职者
              </GlowButton>
              <GlowButton className="ty-role-sub" size="sm" radius={100} tint="#55cdf2" tintOpacity={0.1} textColor="#55cdf2" lineColor="#55cdf2" baseColor="#0b141a" onClick={() => goTo('about')}>
                {PROFILE.name}
              </GlowButton>
            </div>
          </div>

          <div className="ty-folder-wrap" data-reveal>
            <FolderFloat
              className="ty-folder-float cursor-target"
              items={notes}
              label={'期待\n您的\n来信'}
              sublabel=""
              trigger="hover"
              closeOnSelect
              physics
              drift={0.35}
              folderColor="#66d2f4"
              frontColor="#55cdf2"
              paperColor="#ffffff"
              itemColor="#eaf9ff"
              itemTextColor="#0b4967"
              labelColor="rgba(9,58,85,0.34)"
              width={390}
              height={272}
              radius={16}
              spread={286}
              lift={46}
              tilt={6}
              flapAngle={18}
              restAngle={0}
              openDuration={560}
              stagger={55}
              bounce={0.35}
              onSelect={onNoteSelect}
              onOpenChange={setFolderOpen}
            />
            <div className="ty-folder-hint">
              {folderOpen ? '拖动纸条 · 点击任一联系方式' : '悬停文件夹 · 让祝福飘出来'}
            </div>
          </div>

          <div className="ty-side ty-side-right" data-reveal>
            <div className="ty-year-vertical">（贰零<br />贰柒<sup>+</sup>）</div>
          </div>
        </div>

        <div className="ty-bottom">
          <div className="ty-end" data-reveal><span className="ty-end-slash" />完。</div>

          <div className="ty-contact" data-reveal>
            <div className="ty-contact-row">
              <span className="ty-contact-label">tel</span>
              <a className="cursor-target" data-cursor-label="拨打电话" href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
              <GlowButton size="sm" radius={100} className="ty-copy" onClick={() => copy(PROFILE.phone, 'phone')} aria-label="复制电话">
                {copied === 'phone' ? '已复制' : '复制'}
              </GlowButton>
            </div>
            <div className="ty-contact-row">
              <span className="ty-contact-label">wechat</span>
              <span>{PROFILE.wechat}</span>
              <GlowButton size="sm" radius={100} className="ty-copy" onClick={() => copy(PROFILE.wechat, 'wechat')} aria-label="复制微信号">
                {copied === 'wechat' ? '已复制' : '复制'}
              </GlowButton>
            </div>
            <div className="ty-contact-row">
              <span className="ty-contact-label">email</span>
              <a className="cursor-target" data-cursor-label="发送邮件" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <GlowButton size="sm" radius={100} className="ty-copy" onClick={() => copy(PROFILE.email, 'email')} aria-label="复制邮箱">
                {copied === 'email' ? '已复制' : '复制'}
              </GlowButton>
            </div>
            <GlowButton className="ty-top-btn" size="sm" radius={100} onClick={() => goTo('home')}>
              回到顶部 ↑
            </GlowButton>
          </div>
        </div>
      </div>
      <div className="ty-bottom-rule" />
    </section>
  )
}

export default function App() {
  const active = useActiveNav()
  const [scrolled, setScrolled] = useState(false)
  const topRef = useRef(0)

  useReveal()

  useEffect(() => {
    const onScroll = () => {
      topRef.current = window.scrollY
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn cursorColor="#ffffff" cursorColorOnTarget="#55cdf2" />
      <Header active={active} scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <Work />
        <Contact />
      </main>
    </>
  )
}
