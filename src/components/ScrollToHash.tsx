import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

function ScrollToHash() {
  const { hash, pathname } = useLocation();
const navigationType = useNavigationType();

  useEffect(() => {
   if (!hash) {
  if (navigationType !== "POP") {
    window.scrollTo(0, 0);
  }
  return;
}

    const element = document.querySelector(hash);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
}, [hash, pathname, navigationType]);

  return null;
}

export default ScrollToHash;
