import { CombinedError, Operation, cacheExchange, createClient, errorExchange, fetchExchange } from 'urql';
import { retryExchange } from '@urql/exchange-retry';
import { AuthUtilities, authExchange } from '@urql/exchange-auth';

// CSRF Token 存储
const CSRF_TOKEN_KEY = 'anti-csrftoken-a2z';

// 自定义 fetch 函数，拦截响应 header
const customFetch: typeof fetch = async (input, init) => {
    const response = await fetch(input, init);
    const csrfToken = response.headers.get(CSRF_TOKEN_KEY);
    if (csrfToken) {
        localStorage.setItem(CSRF_TOKEN_KEY, csrfToken);
    }
    return response;
};

export const client = createClient({
    url: 'https://sellercentral.amazon.com/ox-api/graphql',
    fetchOptions: {
        method: 'POST'
    },
    fetch: customFetch,
    exchanges: [
        cacheExchange,
        errorExchange({
            onError: ({ graphQLErrors }: CombinedError) => {
                for (const err of graphQLErrors) {
                    eLog(err);
                }
            }
        }),
        retryExchange({
            initialDelayMs: 1000,
            maxDelayMs: 15000,
            randomDelay: true,
            maxNumberAttempts: 2,
            retryIf: (error: CombinedError, operation: Operation) => {
                eLog(error, operation);
                return !!(error.graphQLErrors.length > 0 || error.networkError);
            }
        }),
        // @ts-expect-error Urql types seem to be misconfigured
        authExchange(async (utils: AuthUtilities) => {
            return {
                addAuthToOperation(operation: Operation) {
                    const token = localStorage.getItem(CSRF_TOKEN_KEY);
                    if (token) {
                        return utils.appendHeaders(operation, {
                            [CSRF_TOKEN_KEY]: token
                        });
                    }
                    return operation;
                }
            };
        }),
        fetchExchange
    ]
});
