import { LucideIcon } from 'lucide-react';

export interface Coach {
  id: string;
  name: string;
  title: string;
  bio: string;
  bioZh: string;
  image: string;
  rates: {
    lessons: number;
    pricePerClass: number;
    total: number;
  }[];
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    titleZh: string;
    subtitleZh: string;
    backgroundImage: string;
  };
  about: {
    title: string;
    titleZh: string;
    description: string;
    descriptionZh: string;
    image: string;
  };
  trackman: {
    title: string;
    titleZh: string;
    quote: string;
    quoteZh: string;
    features: string[];
    featuresZh: string[];
    image: string;
  };
  coaches: Coach[];
  juniorPrograms: {
    title: string;
    titleZh: string;
    description: string;
    descriptionZh: string;
    image: string;
    packages: {
      name: string;
      nameZh: string;
      price: string;
      details: string;
    }[];
    testimonials: {
      name: string;
      age: number;
      quote: string;
      quoteZh: string;
    }[];
  };
  acceleratedLearning: {
    title: string;
    titleZh: string;
    description: string;
    descriptionZh: string;
    features: {
      title: string;
      titleZh: string;
      detail: string;
    }[];
  };
  golfCamps: {
    title: string;
    titleZh: string;
    description: string;
    descriptionZh: string;
    localCamps: string[];
    destinationCamps: string[];
  };
  contact: {
    phone: string;
    wechat: string;
    address: string;
  };
}

export const initialContent: SiteContent = {
  hero: {
    title: "Elevate Your Game. Unleash Your Potential.",
    subtitle: "Up & Down Golf Academy",
    titleZh: "提升球技，释放潜能",
    subtitleZh: "学院宣传册",
    backgroundImage: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=2070&auto=format&fit=crop"
  },
  about: {
    title: "About the Academy",
    titleZh: "关于学院",
    description: "Imagine lowering your handicap with every swing, guided by coaches who see your unique potential. At Up and Down Academy, we don’t just teach golf—we craft journeys. Whether you’re gripping a club for the first time or chasing tournament glory, our PGA & CGA certified coaches tailor every lesson to your style, blending art and science to refine your technique.",
    descriptionZh: "想象每一次挥杆都在降低差点，背后有深谙你独特潜力的教练团队指引。在 UP & DOWN 学院，我们不止于教授高尔夫 —— 更致力于打造专属旅程。无论你是首次握杆的新手，还是追逐赛事荣耀的高手，我们的英国（PGA）与中国高尔夫协会（CGA）认证教练均会因材施教，以科学与艺术结合的方式雕琢你的技术。",
    image: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?q=80&w=2071&auto=format&fit=crop"
  },
  trackman: {
    title: "TrackMan: The Future of Coaching",
    titleZh: "重塑教学的未来",
    quote: "TrackMan doesn't just measure your swing—it illuminates your potential.",
    quoteZh: "TrackMan不仅测量挥杆，更照亮你的潜力边界。",
    features: [
      "30+ Metrics: From club head speed to impact precision",
      "Swing-Video Sync: See exactly how your mechanics compare to pros",
      "No Guesswork: Data tells the truth—so you can improve with confidence"
    ],
    featuresZh: [
      "30 + 核心指标：从杆头速度到击球精准度",
      "挥杆视频同步分析：直观对比职业选手动作",
      "科学决策：数据取代经验猜测"
    ],
    image: "https://images.unsplash.com/photo-1592919016381-f07ece63f201?q=80&w=2070&auto=format&fit=crop"
  },
  coaches: [
    {
      id: "mathew",
      name: "Mathew Webb",
      title: "Founder & British PGA Professional",
      bio: "Hailing from Newcastle, England, Mathew Webb is a seasoned golf professional with a distinguished career in elite competition, including NCAA collegiate golf in the U.S. and multiple international tours. As academy founder, he blends deep technical knowledge from world-class golf institutions with a student-centric approach.",
      bioZh: "来自英格兰纽卡斯尔的马修·韦伯是资深高尔夫职业选手，拥有 NCAA 美国大学联赛及多项国际巡回赛参赛经历。作为学院创始人，他将顶尖高尔夫机构的专业积淀与以学员为中心的教学理念相结合。",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
      rates: [
        { lessons: 10, pricePerClass: 1300, total: 13000 },
        { lessons: 20, pricePerClass: 1200, total: 24000 },
        { lessons: 40, pricePerClass: 1100, total: 44000 }
      ]
    },
    {
      id: "sonny",
      name: "Sonny Williams",
      title: "British PGA Professional",
      bio: "Experienced PGA Professional with a passion for junior golf development, custom fitting, and personalized coaching. Former elite junior golfer with multiple regional wins, including the British Junior Golf Tour.",
      bioZh: "专注青少年高尔夫培养、球具定制及个性化教学。曾作为精英青少年球手在英国青少年高尔夫巡回赛等多项区域赛事中夺冠。",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
      rates: [
        { lessons: 10, pricePerClass: 1200, total: 12000 },
        { lessons: 20, pricePerClass: 1100, total: 22000 },
        { lessons: 40, pricePerClass: 1000, total: 40000 }
      ]
    },
    {
      id: "forrest",
      name: "Forrest Lin",
      title: "CGA Intermediate Coach",
      bio: "A distinguished graduate of Sanya University's Golf Program, Forrest brings years of dedicated golf coaching experience, blending academic rigor with hands-on expertise.",
      bioZh: "三亚学院高尔夫专业优秀毕业生，深耕高尔夫教学领域多年，兼具扎实的学术功底与丰富的实战经验。",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
      rates: [
        { lessons: 10, pricePerClass: 800, total: 8000 },
        { lessons: 20, pricePerClass: 700, total: 14000 },
        { lessons: 40, pricePerClass: 600, total: 24000 }
      ]
    }
  ],
  juniorPrograms: {
    title: "Junior Coaching: Where Passion Meets Purpose",
    titleZh: "青少年教学：以热爱为起点，以成长为目标",
    description: "For young golfers, we spark curiosity first. Our programs blend playfulness with skill-building, nurturing a lifelong love for the game. From mini-course adventures to advanced training, we equip the next generation to excel—on and off the green.",
    descriptionZh: "对于年轻球手，我们首先点燃对高尔夫的好奇。课程融合趣味性与专业性，在迷你球场的探索中培养终身热爱。从基础启蒙到进阶训练，我们为下一代冠军奠定扎实根基。",
    image: "https://images.unsplash.com/photo-1591491640784-3232eb748d4b?q=80&w=2070&auto=format&fit=crop",
    packages: [
      { name: "Junior Starter", nameZh: "青少年启蒙", price: "¥2,800", details: "5 Lessons, Basic Fundamentals" },
      { name: "Junior Elite", nameZh: "青少年精英", price: "¥8,500", details: "15 Lessons, Video Analysis" },
      { name: "Summer Camp", nameZh: "夏令营", price: "¥12,000", details: "5 Days Immersive Training" }
    ],
    testimonials: [
      { name: "Leo", age: 10, quote: "I love learning with Coach Mathew! The TrackMan games are so much fun.", quoteZh: "我喜欢和 Mathew 教练一起学习！TrackMan 游戏太好玩了。" },
      { name: "Sarah", age: 14, quote: "The academy helped me break 90 for the first time. The video analysis is amazing.", quoteZh: "学院帮我第一次突破了 90 杆。视频分析太棒了。" }
    ]
  },
  acceleratedLearning: {
    title: "Accelerated Learning Program (ALP)",
    titleZh: "高球飞跃计划",
    description: "The Gold Standard of Golf Development. No more vague progress reports. ALP delivers monthly grade-style assessments, comparing your performance to tour-level benchmarks.",
    descriptionZh: "高球进阶的黄金标准。摒弃模糊的进步评估，ALP 采用月度分级报告体系，对标职业选手数据模型，清晰呈现技术短板与提升路径。",
    features: [
      { title: "Head Coach Session", titleZh: "主教练课", detail: "Customize technical optimization plans with our lead coach." },
      { title: "Assistant Coach Session", titleZh: "助教教练课", detail: "Continuously refine mechanics and solidify learning outcomes." },
      { title: "Practice & Testing", titleZh: "陪练测试课", detail: "Collect long/short game data to pinpoint improvement areas." }
    ]
  },
  golfCamps: {
    title: "Golf Camps & On-Course Coaching",
    titleZh: "高尔夫训练营与实战",
    description: "Train year-round in our state-of-the-art indoor facility! Designed for all ages, our camps blend pro instruction with fun.",
    descriptionZh: "顶级室内场馆支持全年训练，各年龄段适用，融合专业教学与趣味氛围。",
    localCamps: ["Fundamentals", "Course Prep", "Skill Focus", "Fun Zone"],
    destinationCamps: ["England: Historic links courses", "Sanya: Tropical sea-view greens", "Yangjiang: Mountain-ocean coastal layouts"]
  },
  contact: {
    phone: "+86-188-2042-4202",
    wechat: "UpAndDownGolf",
    address: "Lanpeng Driving Range / Peach Garden / Dragon Lake Golf Club"
  }
};
