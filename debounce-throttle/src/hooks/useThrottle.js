import { useCallback, useRef } from "react";

function useThrottle(callback, delay = 1000) {

    const lastTime = useRef(0);

    const throttledFunction = useCallback((...args) => {

        const currentTime = Date.now();

        if (currentTime - lastTime.current >= delay) {

            callback(...args);

            lastTime.current = currentTime;
        }

    }, [callback, delay]);

    return throttledFunction;
}

export default useThrottle;