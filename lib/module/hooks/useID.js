"use strict";

import { useEffect, useRef } from 'react';
const getRandomId = () => Math.random().toString(36);
export const useID = defaultID => {
  const idRef = useRef(defaultID || getRandomId());
  useEffect(() => {
    return () => {
      idRef.current = defaultID || getRandomId();
    };
  }, [defaultID]);
  return idRef.current;
};
//# sourceMappingURL=useID.js.map