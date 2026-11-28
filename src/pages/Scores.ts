import { storageUrl } from '../storage';
import { WorkCard } from '../components/WorkCard';
import { VideoPlayer } from '../components/VideoPlayer';
import type { ScoreClip } from '../types';

function isUrl(path: string): boolean {
    try {
        new URL(path);
        return true;
    } catch {
        return false;
    }
}

function getMediaSrc(path: string): string {
    return isUrl(path) ? path : storageUrl(`scores/${path}`);
}

export async function renderScoresPage(container: HTMLElement): Promise<void> {
    try {
        const response = await fetch(storageUrl('scores/objects.json'));
        if (!response.ok) throw new Error(`Scores collection responded ${response.status}`);
        const items: ScoreClip[] = await response.json();

        container.innerHTML = '';

        const grid = document.createElement('div');
        grid.className = 'work-grid work-grid--scroll';

        items.forEach((item) => {
            grid.appendChild(
                WorkCard({
                    name: item.name,
                    description: item.description,
                    mediaElement: VideoPlayer({
                        src: getMediaSrc(item.path),
                        title: item.name,
                    }),
                    kicker: item.kind,
                })
            );
        });

        container.appendChild(grid);
    } catch (error) {
        container.innerHTML = '<p class="error">Unable to load scores collection.</p>';
        console.error('Failed to load scores data:', error);
    }
}
