import { useMemo, useState } from 'react';

const useViewMode = () => {
  const [mode, setMode] = useState<'view_mode' | 'edit_mode'>('view_mode');

  const setViewMode = () => setMode('view_mode');
  const setEditMode = () => setMode('edit_mode');

  const isViewMode = useMemo(() => {
    return mode === 'view_mode';
  }, [mode]);

  return { isViewMode, setViewMode, setEditMode };
};

export default useViewMode;
