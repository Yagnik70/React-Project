import { useEffect, useState } from "react";

const PageWrapper = ({ children }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300); // small delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={loaded ? "animate-fade-in-up" : "opacity-0"}>
      {children}
    </div>
  );
};

export default PageWrapper;
