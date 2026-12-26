import { useEffect, useRef } from "react";

/** The full clickable workspace. Its code is fetched only on the page that shows it. */
const AdHubDemo = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gone = false;
    let remove: (() => void) | undefined;
    import("../adhub/demo.js").then(({ mountDemo }) => {
      if (!gone && ref.current) remove = mountDemo(ref.current);
    });
    return () => {
      gone = true;
      remove?.();
    };
  }, []);

  return <div className="amd amd-loading" ref={ref} />;
};

export default AdHubDemo;
