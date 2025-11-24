import { useEffect } from 'react';

// 定义一个特殊的错误类，用于请求拦截并返回自定义响应
class MockResponseError extends Error {
    responseInit: ResponseInit;
    responseData: any;

    constructor(data: any, init: ResponseInit = { status: 200, statusText: 'OK' }) {
        super('MOCK_RESPONSE');
        this.name = 'MockResponseError';
        this.responseData = data;
        this.responseInit = init;
    }
}

// 定义拦截器回调函数类型
interface FetchInterceptorOptions {
    onRequest?: (
        input: RequestInfo | URL,
        init?: RequestInit
    ) => [RequestInfo | URL, RequestInit | undefined] | Promise<[RequestInfo | URL, RequestInit | undefined]> | never;
    onResponse?: (input: RequestInfo | URL, response: Response, init?: RequestInit) => Response | Promise<Response>;
    onError?: (error: Error, input: RequestInfo | URL, init?: RequestInit) => Promise<Response> | Error;
}

// 保存原始的 fetch 方法
const originalFetch = window.fetch;

/**
 * 创建一个拦截 fetch 的函数
 * @param options 拦截器选项
 */
export function setupFetchInterceptor(options: FetchInterceptorOptions = {}): void {
    const { onRequest, onResponse, onError } = options;

    window.fetch = async function interceptedFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
        let processedInput = input;
        let processedInit = init;
        try {
            if (onRequest) {
                const result = onRequest(input, init);
                if (result instanceof Promise) {
                    [processedInput, processedInit] = await result;
                } else {
                    [processedInput, processedInit] = result;
                }
            }
            const response = await originalFetch(processedInput, processedInit);

            // 检查响应头的 Content-Type 和 Content-Disposition
            const contentType = response.headers.get('content-type');
            const contentDisposition = response.headers.get('content-disposition');
            const isFileDownload =
                contentDisposition?.includes('attachment') ||
                (contentType && !contentType.includes('application/json') && !contentType.includes('text/'));

            // 如果是文件下载请求，直接返回原始响应
            if (isFileDownload) {
                return Promise.resolve(response);
            }

            if (onResponse) {
                return await Promise.resolve(onResponse(processedInput, response.clone(), processedInit));
            }
            return response;
        } catch (error) {
            if (error instanceof MockResponseError) {
                const { responseData, responseInit } = error;
                const body = responseData === null ? null : typeof responseData === 'string' ? responseData : JSON.stringify(responseData);
                return new Response(body, responseInit);
            }
            if (onError && error instanceof Error) {
                const errorResult = onError(error, input, init);
                if (errorResult instanceof Error) {
                    throw errorResult;
                } else {
                    return errorResult;
                }
            }
            throw error;
        }
    };
}

/**
 * 恢复原始的 fetch 方法
 */
export function restoreFetch(): void {
    window.fetch = originalFetch;
}

/**
 * React hook 来管理 fetch 拦截器
 * @param options 拦截器选项
 */
export function useFetchInterceptor(options: FetchInterceptorOptions = {}): void {
    useEffect(() => {
        setupFetchInterceptor(options);

        // 组件卸载时恢复原始 fetch
        return () => {
            restoreFetch();
        };
    }, [
        // 使用 JSON.stringify 来监听对象变化
        // eslint-disable-next-line react-hooks/exhaustive-deps
        JSON.stringify({
            onRequest: options.onRequest?.toString(),
            onResponse: options.onResponse?.toString(),
            onError: options.onError?.toString()
        })
    ]);
}

export { MockResponseError };

export default useFetchInterceptor;
