// Tracks whether the viewport is narrower than the supplied breakpoint.
import { useEffect, useState } from "react";

const useIsNarrow = (breakpoint = 720) => {
    const query = `(max-width: ${breakpoint}px)`;
    const [isNarrow, setIsNarrow] = useState(() => window.matchMedia(query).matches);

    useEffect(() => {
        const mediaQuery = window.matchMedia(query);
        const handleChange = (event) => setIsNarrow(event.matches);

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [query]);

    return isNarrow;
};

export default useIsNarrow;
