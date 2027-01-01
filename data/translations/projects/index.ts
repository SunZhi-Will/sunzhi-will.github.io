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
import { prism } from './prism';
import { studentGames } from './student-games';
import { geoseeker } from './geoseeker';
import { websiteToMarkdown } from './website-to-markdown';
import { carbon } from './carbon';
import { specformula } from './specformula';
import { bladeAppraiser } from './blade-appraiser';
import { swordTrio } from './sword-trio';
import { crystalAxe } from './crystal-axe';
import { whiteGlove } from './white-glove';
import { arcbreakers } from './arcbreakers';
import { mendingIsles } from './mending-isles';
import { chronicleRealms } from './chronicle-realms';
import { tozmi8 } from './tozmi-8';
import { blendseek } from './blendseek';
import { gcpBillingGuard } from './gcp-billing-guard';
import { sunDevOrchestrator } from './sun-dev-orchestrator';
import { aiMixerTalk } from './ai-mixer-talk';
import { projectStories } from './stories';
import { linkState } from '@/data/link-status';
import { withWebp } from '@/lib/project-images';

import type { MergeTarget, ProjectStatus } from '@/types/project-status';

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
    // 作品現況：現在還有沒有在做。和 release 是兩件事：release 說訪客現在能不能用，
    // 所以典藏作品也可以是 demo（停止開發，但還能玩）。沒有確認過就留空，畫面不顯示
    status?: ProjectStatus;
    // status 是 merged 時必填：併到站內哪個作品，或還沒有作品頁的外部網站
    mergedInto?: MergeTarget;
    // 專案資料沒有寫到的正式網址
    site?: string;
    // 公開的原始碼網址。真的公開、訪客打得開才填，沒填就不顯示
    source?: string;
    timelineOrder: number;
    startYear?: number;
};

// 併入的對象還沒有作品頁，先連到它自己的網站。之後補了作品頁就改成 { slug }
const SUN_ASSETS: MergeTarget = { name: { 'zh-TW': 'SunAssets 遊戲素材庫', en: 'SunAssets' }, href: 'https://assets.synvize.com' };
const SMART_SHIFT: MergeTarget = { name: { 'zh-TW': '智慧排班 SmartShift AI', en: 'SmartShift AI' }, href: 'https://smartshift-ai.sunzhi.workers.dev' };
const NOTIVOYA: MergeTarget = { name: { 'zh-TW': 'Notivoya 無邊界筆記', en: 'Notivoya' }, href: 'https://notivoya.synvize.com' };
// 還沒有公開網站，只顯示名稱
const LOCAL_COMMERCE: MergeTarget = { name: { 'zh-TW': 'LocalCommerce', en: 'LocalCommerce' } };

// 搬進本站的小工具，站內網址不含語言前綴
const SITE_TOOLS: MergeTarget = { name: { 'zh-TW': '本站的小工具', en: 'the tools on this site' }, href: '/tools' };

const projectEntries: ProjectEntry[] = [
    { project: vozmira, slug: 'vozmira', status: 'maintained', timelineOrder: 45, startYear: 2026 },
    { project: mountainsUnreturned, slug: 'where-the-mountains-await', status: 'maintained', timelineOrder: 44, startYear: 2026 },
    { project: sunkoro, slug: 'sunkoro', status: 'active', release: 'live', timelineOrder: 43, startYear: 2026 },
    { project: fangjie, slug: 'fangjie', status: 'active', release: 'demo', timelineOrder: 42, startYear: 2026 },
    // 趣味作品，不佔上方精選卡的位置，排在作品格第一個
    { project: morphline, slug: 'morphline', timelineOrder: 41.5, startYear: 2026 },
    { project: vwonest, slug: 'vwonest', status: 'maintained', release: 'live', site: 'https://vwonest.synvize.com', timelineOrder: 41.4, startYear: 2026 },
    { project: schedary, slug: 'schedary', status: 'merged', mergedInto: SMART_SHIFT, timelineOrder: 41.3, startYear: 2026 },
    { project: tagStory, slug: 'tag-story', release: 'live', timelineOrder: 41.2, startYear: 2026 },
    { project: usermeld, slug: 'usermeld', status: 'maintained', timelineOrder: 41.1, startYear: 2026 },
    // 2027-01 補上的作品。放在精選卡與 2026 下半年的主要作品之後，不動首頁原本的前幾張
    { project: arcbreakers, slug: 'arcbreakers', status: 'active', release: 'live', timelineOrder: 41.09, startYear: 2026 },
    { project: tozmi8, slug: 'tozmi-8', status: 'maintained', release: 'live', timelineOrder: 41.08, startYear: 2026 },
    { project: chronicleRealms, slug: 'chronicle-realms', status: 'archived', release: 'demo', timelineOrder: 41.07, startYear: 2026 },
    { project: mendingIsles, slug: 'mending-isles', status: 'archived', release: 'demo', timelineOrder: 41.06, startYear: 2026 },
    { project: whiteGlove, slug: 'white-glove', status: 'prototype', timelineOrder: 41.05, startYear: 2026 },
    { project: bladeAppraiser, slug: 'blade-appraiser', status: 'merged', mergedInto: SUN_ASSETS, source: 'https://github.com/SunZhi-Will/blade-appraiser-open', timelineOrder: 41.04, startYear: 2026 },
    { project: swordTrio, slug: 'sword-trio', status: 'merged', mergedInto: SUN_ASSETS, source: 'https://github.com/SunZhi-Will/sword-trio-open', timelineOrder: 41.03, startYear: 2026 },
    { project: crystalAxe, slug: 'crystal-axe', status: 'merged', mergedInto: SUN_ASSETS, source: 'https://github.com/SunZhi-Will/crystal-axe-open', timelineOrder: 41.02, startYear: 2026 },
    { project: aiMixerTalk, slug: 'ai-mixer-talk', status: 'archived', timelineOrder: 41.01, startYear: 2026 },
    { project: blendseek, slug: 'blendseek', status: 'archived', timelineOrder: 41.005, startYear: 2026 },
    { project: gcpBillingGuard, slug: 'gcp-billing-guard', status: 'maintained', source: 'https://github.com/SunZhi-Will/gcp-billing-guard-open', timelineOrder: 41.004, startYear: 2026 },
    { project: sunDevOrchestrator, slug: 'sun-dev-orchestrator', status: 'archived', source: 'https://github.com/SunZhi-Will/sun-dev-orchestrator-open', timelineOrder: 41.003, startYear: 2026 },
    { project: prism, slug: 'prism', status: 'archived', timelineOrder: 41.002, startYear: 2026 },
    { project: nexusos, slug: 'nexusos', timelineOrder: 41, startYear: 2026 },
    { project: openring, slug: 'openring', status: 'maintained', timelineOrder: 40, startYear: 2026 },
    { project: broadvize, slug: 'broadvize', status: 'maintained', release: 'live', site: 'https://broadvize.synvize.com', timelineOrder: 39, startYear: 2025 },
    { project: threado, slug: 'threado', status: 'merged', mergedInto: { slug: 'broadvize' }, timelineOrder: 38, startYear: 2025 },
    { project: skyvize, slug: 'skyvize', status: 'merged', mergedInto: { slug: 'broadvize' }, timelineOrder: 37, startYear: 2026 },
    { project: resumeai, slug: 'resumeai', status: 'archived', timelineOrder: 36, startYear: 2025 },
    { project: codeltp, slug: 'codeltp', status: 'archived', timelineOrder: 35, startYear: 2025 },
    { project: aiDebtScanner, slug: 'trycodescan', status: 'archived', timelineOrder: 34, startYear: 2025 },
    { project: vibegame, slug: 'vibegame', status: 'active', release: 'live', site: 'https://games.synvize.com', timelineOrder: 33, startYear: 2026 },
    { project: allvibe, slug: 'allvibe', status: 'merged', mergedInto: { slug: 'vibegame' }, timelineOrder: 31, startYear: 2025 },
    { project: ticktive, slug: 'ticktive', timelineOrder: 30, startYear: 2025 },
    { project: threadsStoryRecap, slug: 'threads-story-recap', status: 'merged', mergedInto: { slug: 'threads-saver' }, timelineOrder: 29, startYear: 2025 },
    { project: cardflow, slug: 'cardflow', status: 'archived', timelineOrder: 28, startYear: 2025 },
    { project: veyoShop, slug: 'veyoshop', status: 'merged', mergedInto: LOCAL_COMMERCE, source: 'https://github.com/SunZhi-Will/veyo-shop-open', timelineOrder: 27, startYear: 2025 },
    { project: promptly, slug: 'promptly', status: 'archived', timelineOrder: 26, startYear: 2025 },
    { project: fliptok, slug: 'fliptok', status: 'archived', timelineOrder: 25, startYear: 2025 },
    { project: liminal, slug: 'liminal', timelineOrder: 24, startYear: 2025 },
    { project: taipeiCityDashboard, slug: 'taipei-city-dashboard', authored: false, timelineOrder: 23, startYear: 2025 },
    { project: vibeacademy, slug: 'vibeacademy', status: 'merged', mergedInto: { slug: 'sunkoro' }, timelineOrder: 22, startYear: 2026 },
    { project: vibeWorkshop, slug: 'vibeworkshop', status: 'merged', mergedInto: { slug: 'sunkoro' }, timelineOrder: 21, startYear: 2025 },
    { project: kapzoom, slug: 'kapzoom', status: 'maintained', timelineOrder: 20, startYear: 2025 },
    { project: specformula, slug: 'specformula', timelineOrder: 19, startYear: 2025 },
    { project: zettelify, slug: 'zettelify', status: 'merged', mergedInto: NOTIVOYA, timelineOrder: 18, startYear: 2025 },
    { project: toolnest, slug: 'toolnest', status: 'merged', mergedInto: SITE_TOOLS, timelineOrder: 17, startYear: 2025 },
    { project: websiteToMarkdown, slug: 'website-to-markdown', status: 'archived', timelineOrder: 16.9, startYear: 2025 },
    { project: geoseeker, slug: 'geoseeker', status: 'archived', timelineOrder: 16.8, startYear: 2025 },
    { project: ithomeHelper, slug: 'ithome-helper', release: 'live', timelineOrder: 16, startYear: 2024 },
    { project: threadsSaver, slug: 'threads-saver', status: 'active', release: 'live', timelineOrder: 15, startYear: 2025 },
    { project: postly, slug: 'postly', status: 'archived', timelineOrder: 14, startYear: 2024 },
    { project: lexitechly, slug: 'lexitechly', status: 'active', release: 'live', timelineOrder: 13, startYear: 2025 },
    { project: coinhub, slug: 'coinhub', status: 'archived', timelineOrder: 12, startYear: 2025 },
    { project: sunui, slug: 'sun-ui-design', status: 'active', release: 'live', timelineOrder: 11, startYear: 2025 },
    { project: gformAi, slug: 'google-form-ai', status: 'archived', timelineOrder: 10, startYear: 2025 },
    { project: deepcrawlai, slug: 'deepcrawlai', status: 'archived', timelineOrder: 9, startYear: 2025 },
    { project: synvize, slug: 'synvize', status: 'maintained', timelineOrder: 8, startYear: 2025 },
    { project: snapraze, slug: 'snapraze', status: 'archived', timelineOrder: 7, startYear: 2025 },
    { project: memorylane, slug: 'memorylane', status: 'archived', timelineOrder: 6, startYear: 2025 },
    { project: factory, slug: 'factory-anti-error', timelineOrder: 5, startYear: 2025 },
    { project: carbon, slug: 'carbon', authored: false, timelineOrder: 4, startYear: 2017 },
    { project: arGame, slug: 'ar-garbage-truck', timelineOrder: 3, startYear: 2024 },
    { project: vrGame, slug: 'vr-dinosaur-shooting', timelineOrder: 2, startYear: 2024 },
    { project: linebot, slug: 'line-bot-hr', timelineOrder: 1, startYear: 2024 },
    { project: studentGames, slug: 'student-games', status: 'archived', timelineOrder: 0.5, startYear: 2021 }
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

// 把併入對象換成畫面要用的名稱與網址。slug 打錯會直接讓建置失敗，不會留下死連結
const resolveMerge = (slug: string, lang: SupportedLang, status?: ProjectStatus, target?: MergeTarget) => {
    if ((status === 'merged') !== Boolean(target)) throw new Error(`${slug}: merged 與 mergedInto 要一起填`);
    if (!target) return undefined;
    if (!('slug' in target)) return { name: target.name[lang], href: target.href };
    const entry = projectEntries.find((item) => item.slug === target.slug);
    if (!entry || target.slug === slug) throw new Error(`${slug}: 找不到併入的作品 ${target.slug}`);
    return { name: entry.project[lang].title.split(' - ')[0], slug: target.slug };
};

const buildProjects = (lang: SupportedLang) => {
    return projectEntries
        .map(({ project, slug, authored = true, release, status, mergedInto, site, source, timelineOrder, startYear }) => ({
            ...project[lang],
            ...resolveLinks({ demo: site, ...(project[lang] as ProjectItem) }),
            release,
            status,
            mergedInto: resolveMerge(slug, lang, status, mergedInto),
            story: projectStories[slug]?.[lang],
            source: source && linkState(source) === 'ok' ? source : undefined,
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
