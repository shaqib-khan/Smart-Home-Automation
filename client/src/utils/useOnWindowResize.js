// Tremor useOnWindowResize [v0.0.2]

import * as React from "react";

export const useOnWindowResize = (handler) => {
  React.useEffect(() => {
    const handleResize = () => {
      if (typeof handler === 'function') {
        handler();
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [handler]);
};
