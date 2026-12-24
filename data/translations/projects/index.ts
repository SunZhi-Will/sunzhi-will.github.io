import { morphline } from './morphline';
import { schedary } from './schedary';
import { usermeld } from './usermeld';
import { vwonest } from './vwonest';
import { tagStory } from './tag-story';
import { vozmira } from './vozmira';
import { mountainsUnreturned } from './mountains-unreturned';
import { sunkoro } from './sunkoro';
import { fangjie } from './fangjie';
import { threadsSaver } from './threads-saver';
import { postly } from './postly';
import { lexitechly } from './lexitechly';
import { coinhub } from './coinhub';
import { sunui } from './sunui';
import { gformAi } from './gform-ai';
import { deepcrawlai } from './deepcrawlai';
import { synvize } from './synvize';
import { snapraze } from './snapraze';
import { memorylane } from './memorylane';
import { factory } from './factory';
import { arGame } from './ar-game';
import { vrGame } from './vr-game';
import { linebot } from './linebot';
import { ithomeHelper } from './ithome-helper';
import { threado } from './threado';
import { broadvize } from './broadvize';
import { cardflow } from './cardflow';
import { aiDebtScanner } from './ai-debt-scanner';
import { skyvize } from './skyvize';
import { allvibe } from './allvibe';
import { vibegame } from './vibegame';
import { ticktive } from './ticktive';
import { promptly } from './promptly';
import { resumeai } from './resumeai';
import { veyoShop } from './veyo-shop';
import { threadsStoryRecap } from './threads-story-recap';
import { codeltp } from './codeltp';
import { fliptok } from './fliptok';
import { openring } from './openring';
import { nexusos } from './nexusos';
import { liminal } from './liminal';
import { taipeiCityDashboard } from './taipei-city-dashboard';
import { vibeacademy } from './vibeacademy';
import { vibeWorkshop } from './vibe-workshop';
import { kapzoom } from './kapzoom';
import { zettelify } from './zettelify';
import { toolnest } from './toolnest';
import { carbon } from './carbon';
import { specformula } from './specformula';
import { linkState } from '@/data/link-status';
import { withWebp } from '@/lib/project-images';

type SupportedLang = 'zh-TW' | 'en';

type ProjectItem = {
    title: string;
    description: string;
    buttonText?: string;
    category: string;
    achievements: string[];
    technologies: string[];
    media: Array<{
        type: 'image' | 'youtube' | 'video';
        src: string;
        alt: string;
        original?: string;
    }>;
    link?: string;
    links?: {
        ios?: string;
        android?: string;
    };
    demo?: string;
    timelineOrder?: number;
    startYear?: number;
};

type LocalizedProject = Record<SupportedLang, Omit<ProjectItem, 'timelineOrder'>>;

type ProjectEntry = {
    project: LocalizedProject;
    // 專案頁的網址 /projects/<slug>，上線後不要改，改了舊連結會失效
    slug: string;
    // 別人的開源專案設為 false，結構化資料就不會標成本人作品
    authored?: boolean;
    // 訪客現在就能使用的產品：live 是正式上線，demo 是只開放試玩。實際打開確認過才標
    release?: 'live' | 'demo';
    // 專案資料沒有寫到的正式網址
    site?: string;
    timelineOrder: number;
    startYear?: number;
};

const projectEntries: ProjectEntry[] = [
    { project: vozmira, slug: 'vozmira', timelineOrder: 45, startYear: 2026 },
    { project: mountainsUnreturned, slug: 'where-the-mountains-await', timelineOrder: 44, startYear: 2026 },
    { project: sunkoro, slug: 'sunkoro', release: 'live', timelineOrder: 43, startYear: 2026 },
    { project: fangjie, slug: 'fangjie', release: 'demo', timelineOrder: 42, startYear: 2026 },
    // 趣味作品，不佔上方精選卡的位置，排在作品格第一個
    { project: morphline, slug: 'morphline', timelineOrder: 41.5, startYear: 2026 },
    { project: vwonest, slug: 'vwonest', release: 'live', site: 'https://vwonest.synvize.com', timelineOrder: 41.4, startYear: 2026 },
    { project: schedary, slug: 'schedary', timelineOrder: 41.3, startYear: 2026 },
    { project: tagStory, slug: 'tag-story', release: 'live', timelineOrder: 41.2, startYear: 2026 },
    { project: usermeld, slug: 'usermeld', timelineOrder: 41.1, startYear: 2026 },
    { project: nexusos, slug: 'nexusos', timelineOrder: 41, startYear: 2026 },
    { project: openring, slug: 'openring', timelineOrder: 40, startYear: 2026 },
    { project: broadvize, slug: 'broadvize', release: 'live', site: 'https://broadvize.synvize.com', timelineOrder: 39, startYear: 2025 },
    { project: threado, slug: 'threado', timelineOrder: 38, startYear: 2025 },
    { project: skyvize, slug: 'skyvize', timelineOrder: 37, startYear: 2026 },
    { project: resumeai, slug: 'resumeai', timelineOrder: 36, startYear: 2025 },
    { project: codeltp, slug: 'codeltp', timelineOrder: 35, startYear: 2025 },
    { project: aiDebtScanner, slug: 'trycodescan', timelineOrder: 34, startYear: 2025 },
    { project: vibegame, slug: 'vibegame', timelineOrder: 33, startYear: 2026 },
    { project: allvibe, slug: 'allvibe', timelineOrder: 31, startYear: 2025 },
    { project: ticktive, slug: 'ticktive', timelineOrder: 30, startYear: 2025 },
    { project: threadsStoryRecap, slug: 'threads-story-recap', timelineOrder: 29, startYear: 2025 },
    { project: cardflow, slug: 'cardflow', timelineOrder: 28, startYear: 2025 },
    { project: veyoShop, slug: 'veyoshop', timelineOrder: 27, startYear: 2025 },
    { project: promptly, slug: 'promptly', timelineOrder: 26, startYear: 2025 },
    { project: fliptok, slug: 'fliptok', timelineOrder: 25, startYear: 2025 },
    { project: liminal, slug: 'liminal', timelineOrder: 24, startYear: 2025 },
    { project: taipeiCityDashboard, slug: 'taipei-city-dashboard', authored: false, timelineOrder: 23, startYear: 2025 },
    { project: vibeacademy, slug: 'vibeacademy', timelineOrder: 22, startYear: 2026 },
    { project: vibeWorkshop, slug: 'vibeworkshop', timelineOrder: 21, startYear: 2025 },
    { project: kapzoom, slug: 'kapzoom', timelineOrder: 20, startYear: 2025 },
    { project: specformula, slug: 'specformula', timelineOrder: 19, startYear: 2025 },
    { project: zettelify, slug: 'zettelify', timelineOrder: 18, startYear: 2025 },
    { project: toolnest, slug: 'toolnest', timelineOrder: 17, startYear: 2025 },
    { project: ithomeHelper, slug: 'ithome-helper', release: 'live', timelineOrder: 16, startYear: 2024 },
    { project: threadsSaver, slug: 'threads-saver', release: 'live', timelineOrder: 15, startYear: 2025 },
    { project: postly, slug: 'postly', timelineOrder: 14, startYear: 2024 },
    { project: lexitechly, slug: 'lexitechly', release: 'live', timelineOrder: 13, startYear: 2025 },
    { project: coinhub, slug: 'coinhub', timelineOrder: 12, startYear: 2025 },
    { project: sunui, slug: 'sun-ui-design', release: 'live', timelineOrder: 11, startYear: 2025 },
    { project: gformAi, slug: 'google-form-ai', timelineOrder: 10, startYear: 2025 },
    { project: deepcrawlai, slug: 'deepcrawlai', timelineOrder: 9, startYear: 2025 },
    { project: synvize, slug: 'synvize', timelineOrder: 8, startYear: 2025 },
    { project: snapraze, slug: 'snapraze', timelineOrder: 7, startYear: 2025 },
    { project: memorylane, slug: 'memorylane', timelineOrder: 6, startYear: 2025 },
    { project: factory, slug: 'factory-anti-error', timelineOrder: 5, startYear: 2025 },
    { project: carbon, slug: 'carbon', authored: false, timelineOrder: 4, startYear: 2017 },
    { project: arGame, slug: 'ar-garbage-truck', timelineOrder: 3, startYear: 2024 },
    { project: vrGame, slug: 'vr-dinosaur-shooting', timelineOrder: 2, startYear: 2024 },
    { project: linebot, slug: 'line-bot-hr', timelineOrder: 1, startYear: 2024 }
];

// 訪客打不開的連結不顯示，改用 sourcePrivate、demoOffline 說明原因
const resolveLinks = ({ link, demo }: Pick<ProjectItem, 'link' | 'demo'>) => {
    const hrefs = [link, demo].filter((href): href is string => Boolean(href));
    const visible = (href?: string) => (href && linkState(href) === 'ok' ? href : undefined);
    return {
        link: visible(link),
        demo: visible(demo),
        sourcePrivate: hrefs.some((href) => linkState(href) === 'private'),
        siteOffline: hrefs.some((href) => linkState(href) === 'offline')
    };
};

const buildProjects = (lang: SupportedLang) => {
    return projectEntries
        .map(({ project, slug, authored = true, release, site, timelineOrder, startYear }) => ({
            ...project[lang],
            ...resolveLinks({ demo: site, ...(project[lang] as ProjectItem) }),
            release,
            media: (project[lang] as ProjectItem).media.map(withWebp),
            slug,
            authored,
            timelineOrder,
            startYear
        }))
        .sort((left, right) => right.timelineOrder - left.timelineOrder);
};

// 專案列表 - 按時間由新到舊排列
export const projects = {
    'zh-TW': buildProjects('zh-TW'),
    'en': buildProjects('en')
};
