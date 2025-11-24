import { useCallback, useRef } from "react";

export function useAbortController() {
    const abortCtrlRef = useRef<AbortController | null>(null);

    const getAbortController = useCallback((): AbortController => {
        abortCtrlRef.current =
            abortCtrlRef.current && !abortCtrlRef.current.signal.aborted
                ? abortCtrlRef.current
                : new AbortController()
        return abortCtrlRef.current
    }, []);

    const abort = useCallback((): void => {
        if (abortCtrlRef.current !== null) {
            abortCtrlRef.current.abort();
            abortCtrlRef.current = null;
        }
    }, []);

    return {
        get signal() { return getAbortController().signal; },
        abort,
    };
}