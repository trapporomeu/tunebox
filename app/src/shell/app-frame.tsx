import { useRouterState } from '@tanstack/react-router';
import { TOP_SAFE_AREA_PADDING } from '@/constants/ui';
import { AudioKeepAlive } from '@/features/playback/audio-keep-alive';
import { AudioPlayer } from '@/features/playback/audio-player';
import { StoryTrackEditor } from '@/features/stories/story-track-editor';
import { useStory } from '@/hooks/use-stories';
import { useStoryStore } from '@/state/story';
import { cn } from '@/utils/cn';
import { TitleBarDragRegion } from './title-bar-drag-region';

interface AppFrameProps {
  children: React.ReactNode;
}

export function AppFrame({ children }: AppFrameProps) {
  const routerState = useRouterState();
  const isStoriesRoute = routerState.location.pathname === '/stories';

  const selectedStoryId = useStoryStore((state) => state.selectedStoryId);
  const { data: story } = useStory(selectedStoryId);

  // Show track editor when on stories route with a selected story that has items
  const showTrackEditor = isStoriesRoute && selectedStoryId && story && story.items.length > 0;

  return (
    <div
      className={cn('h-screen bg-background flex flex-col overflow-hidden', TOP_SAFE_AREA_PADDING)}
    >
      <TitleBarDragRegion />
      <AudioKeepAlive />
      {children}
      {showTrackEditor ? (
        <StoryTrackEditor storyId={story.id} items={story.items} />
      ) : (
        <AudioPlayer />
      )}
    </div>
  );
}
