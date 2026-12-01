import { useCallback, useEffect, useState } from "react";
import useThrottle from '../hooks/useThrottle';

function ThrottleScroll() {

    const [scrollCount, setScrollCount] = useState(0);
    const [scrollPosition, setScrollPosition] = useState(0);

    const handleScroll = useCallback(() => {

        setScrollCount((prev) => prev + 1);

        setScrollPosition(window.scrollY);

        console.log("Throttled scroll executed");

    }, []);

    // Throttle callback
    const throttledScroll = useThrottle(handleScroll, 1000);

    useEffect(() => {

        window.addEventListener(
            "scroll",
            throttledScroll
        );

        return () => {

            window.removeEventListener(
                "scroll",
                throttledScroll
            );

        };

    }, [throttledScroll]);

    return (

        <div className="throttle-section">

            <h2>Throttle Scroll</h2>

            <p>
                Scroll continuously to test throttling.
            </p>

            <div className="stats">

                <div>
                    <h3>{scrollCount}</h3>
                    <p>Function Executions</p>
                </div>

                <div>
                    <h3>{scrollPosition}px</h3>
                    <p>Scroll Position</p>
                </div>

            </div>

            <p className="info">
                Function executes at most once every 1000ms.
            </p>

        </div>
    );
}

export default ThrottleScroll;