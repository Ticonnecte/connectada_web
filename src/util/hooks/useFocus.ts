import { useState } from 'react';

interface UseFocusProps {
  autoFocus: boolean;
  key: string;
  onFocus: () => void;
  onBlur: () => void;
}

export const useFocus = (
  initialFocus: boolean = false,
  id: string = ""
): [(param?: boolean) => void, UseFocusProps] => {
  const [focus, setFocus] = useState(initialFocus);

  const setFocusWithTrueDefault = (param?: boolean) =>
    setFocus(typeof param === "boolean" ? param : true);

  return [
    setFocusWithTrueDefault,
    {
      autoFocus: focus,
      key: `${id}${focus}`,
      onFocus: () => setFocus(true),
      onBlur: () => setFocus(false)
    }
  ];
};
