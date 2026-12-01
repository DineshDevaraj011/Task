
const throttle = (callback, delay) => {
    let lastCall = 0;
    let timer = null;
    let lastArgs = null;

    const throttled = (...args) => {
        const now = Date.now();
        const remaining = delay - (now - lastCall);

        lastArgs = args;

        if (remaining <= 0) {
            clearTimeout(timer);
            timer = null;
            lastCall = now;

            callback(...lastArgs);
            lastArgs = null;
        } else if (!timer) {
            timer = setTimeout(() => {
                lastCall = Date.now();
                timer = null;

                callback(...lastArgs);
                lastArgs = null;
            }, remaining);
        }
    };

    throttled.cancel = () => {
        clearTimeout(timer);
        timer = null;
        lastArgs = null;
    };

    return throttled;
};

export default throttle;
