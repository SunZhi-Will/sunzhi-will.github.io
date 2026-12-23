import { digitimesHackathon } from './digitimes-hackathon';
import { taipeiDesignFestivalHackathon } from './taipei-design-festival-hackathon';
import { doubleCityHackathon } from './double-city-hackathon';
import { tedAiLecture } from './ted-ai-lecture';
import { unityCvCourse } from './unity-cv-course';
import { withWebp } from '@/lib/project-images';

// 活動照片改載入 WebP
const withMedia = <T extends { media: Array<{ type: 'image' | 'youtube' | 'video'; src: string; alt: string }> }>(item: T) => ({
    ...item,
    media: item.media.map(withWebp)
});

export const activities = {
    'zh-TW': {
        hackathons: {
            title: '黑客松',
            items: [
                withMedia(digitimesHackathon['zh-TW']),
                withMedia(doubleCityHackathon['zh-TW']),
                withMedia(taipeiDesignFestivalHackathon['zh-TW'])
            ]
        },
        speaking: {
            title: '演講分享',
            items: [
                withMedia(tedAiLecture['zh-TW'])
            ]
        },
        teaching: {
            title: '教學活動',
            items: [
                withMedia(unityCvCourse['zh-TW'])
            ]
        }
    },
    'en': {
        hackathons: {
            title: 'Hackathons',
            items: [
                withMedia(digitimesHackathon['en']),
                withMedia(doubleCityHackathon['en']),
                withMedia(taipeiDesignFestivalHackathon['en'])
            ]
        },
        speaking: {
            title: 'Speaking',
            items: [
                withMedia(tedAiLecture['en'])
            ]
        },
        teaching: {
            title: 'Teaching',
            items: [
                withMedia(unityCvCourse['en'])
            ]
        }
    }
};
