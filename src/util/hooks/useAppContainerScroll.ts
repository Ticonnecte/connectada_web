import { useState, useLayoutEffect } from 'react';

interface UseAppContainerScrollProps {
  containerId?: string;
}

const useAppContainerScroll = (props: UseAppContainerScrollProps) => {
  const [percent, setPercent] = useState<number | undefined>(undefined);
  const [direction, setDirection] = useState<string | undefined>(undefined);

  useLayoutEffect(() => {
    let appContainer = document.querySelector<HTMLElement>('#app-container');
    if (props?.containerId) {
      appContainer = document.querySelector<HTMLElement>('#' + props?.containerId);
    }

    const updatePercent = () => {
      if (!appContainer) return;

      setPercent((old) => {
        const percent = (appContainer.clientHeight / (appContainer.scrollHeight - appContainer.scrollTop)) * 100;
        const direction = percent > (old ?? 0) ? 'down' : percent < (old ?? 0) ? 'up' : undefined;
        setDirection(direction);

        const rounded = Math.round(percent);

        if (rounded % 5 === 0) {
          return Math.round(rounded);
        } else {
          return old;
        }
      });
    };

    if (appContainer) {
      appContainer.addEventListener('scroll', updatePercent);
    }
    updatePercent();
    return () => {
      if (appContainer) {
        appContainer.removeEventListener('scroll', updatePercent);
      }
    };
  }, [props]);

  return { percent, direction };
};

export default useAppContainerScroll;
