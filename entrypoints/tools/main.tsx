import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';
import { MemoryRouter } from 'react-router-dom';
import { App, ConfigProvider } from 'antd';
import zhCN from 'antd/es/locale/zh_CN';
import { Provider as UrqlProvider } from 'urql';
import '@ant-design/v5-patch-for-react-19';

import ErrorPage from './components/ErrorBoundary';
import MainPage from './App';
import { client } from '@/api/graphql/client';
import { UserContextProvider } from './contexts/UserContext';

import './style.css';
import 'animate.css';

const container = document.getElementById('root');
if (!container) throw new Error('Failed to find the root element');

const root = createRoot(container);

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false
        }
    }
});

root.render(
    <ErrorBoundary fallbackRender={ErrorPage}>
        <React.StrictMode>
            <UrqlProvider value={client}>
                <QueryClientProvider client={queryClient}>
                    <UserContextProvider>
                        <MemoryRouter>
                            <ConfigProvider
                                locale={zhCN}
                                theme={{
                                    token: { colorPrimary: '#fb7701' },
                                    components: {
                                        Message: {
                                            fontSize: 14
                                        },
                                        Segmented: {
                                            itemActiveBg: 'rgba(251, 119, 1, 0.15)',
                                            itemColor: 'rgba(0, 0, 0, 0.65)',
                                            itemHoverBg: 'rgba(251, 119, 1, 0.06)',
                                            itemHoverColor: 'rgba(0, 0, 0, 0.88)',
                                            itemSelectedBg: '#ffffff',
                                            itemSelectedColor: '#fb7701',
                                            trackBg: '#f0f0f0',
                                            trackPadding: 4
                                        }
                                    }
                                }}
                            >
                                <App>
                                    <MainPage />
                                </App>
                            </ConfigProvider>
                        </MemoryRouter>
                    </UserContextProvider>
                </QueryClientProvider>
            </UrqlProvider>
        </React.StrictMode>
    </ErrorBoundary>
);
