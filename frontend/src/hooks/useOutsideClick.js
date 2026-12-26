import { useEffect, useRef } from "react";

export function useOutsideClick(onCloseClick, listenCapturing = true) {
  const ref = useRef(null);
  const callbackRef = useRef(onCloseClick);

  useEffect(() => {
    callbackRef.current = onCloseClick;
  }, [onCloseClick]);

  useEffect(() => {
    const dropdowns = document.querySelectorAll("#dropDown");

    function handleClick(e) {
      const clickedInsideDropdown = Array.from(dropdowns).some((dropdown) =>
        dropdown.contains(e.target),
      );

      if (!ref.current?.contains(e.target) && !clickedInsideDropdown) {
        callbackRef.current();
      }
    }

    document.addEventListener("click", handleClick, listenCapturing);

    return () => {
      document.removeEventListener("click", handleClick, listenCapturing);
    };
  }, [listenCapturing]);

  return ref;
}
