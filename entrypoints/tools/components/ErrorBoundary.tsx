import { CustomerServiceOutlined, ExclamationCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import { Button, Typography } from 'antd';
import type { FallbackProps } from 'react-error-boundary';
import { useNavigate, useRouteError } from 'react-router-dom';

import { eLog } from '@/utils/logging';

import '@/entrypoints/tools/style.css';

const { Title, Text } = Typography;

function parseErrorStack(stack?: string) {
    if (!stack) return [];

    return stack
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.startsWith('at '))
        .map(line => {
            const match = line.match(/at\s+(.+?)\s+\((.+?)\)/) || line.match(/at\s+(.+)/);
            if (!match) return { function: line, location: '' };
            return {
                function: match[1],
                location: match[2] || ''
            };
        });
}

function HookSupportChecker() {
    try {
        const error = useRouteError() as Error;
        const nav = useNavigate();
        const update = () => {
            nav(0);
        };
        return { update, error };
    } catch (error) {
        return false;
    }
}

const ErrorPage = ({ error, resetErrorBoundary }: FallbackProps) => {
    const hook = HookSupportChecker();
    eLog(error);

    const errorMessage = hook ? hook.error.message : error?.message;
    const errorStack = hook ? hook.error.stack : error?.stack;
    const parsedStack = parseErrorStack(errorStack);
    const handleRetry = hook ? hook.update : resetErrorBoundary;

    return (
        <div className="fixed inset-0 flex items-center justify-center p-4 bg-gray-50/80 backdrop-blur-sm">
            <div className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex flex-col items-center mb-8">
                    <ExclamationCircleOutlined className="text-6xl text-red-500 mb-4" />
                    <Title level={2} className="text-center m-0 text-gray-800">
                        系统遇到了一些问题
                    </Title>
                    <Text className="text-gray-500 mt-2">我们正在努力修复，请稍后再试</Text>
                </div>

                <div className="space-y-4">
                    <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                        <Text strong className="block mb-2 text-red-700">
                            错误信息
                        </Text>
                        <Text className="block text-red-600 font-mono text-sm">{errorMessage || '未知错误'}</Text>
                    </div>

                    {parsedStack.length > 0 && (
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                            <Text strong className="block mb-2 text-gray-700">
                                详细信息
                            </Text>
                            <div className="mt-2 space-y-1 max-h-[200px] overflow-y-auto custom-scrollbar">
                                {parsedStack.map((item, index) => (
                                    <div key={index} className="font-mono text-sm">
                                        <span className="text-gray-800">{item.function}</span>
                                        {item.location && <span className="text-gray-500 ml-2">at {item.location}</span>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-center space-x-4 mt-8">
                        <Button type="primary" size="large" icon={<ReloadOutlined />} onClick={handleRetry} className="min-w-[120px]">
                            刷新页面
                        </Button>
                        <Button
                            size="large"
                            icon={<CustomerServiceOutlined />}
                            onClick={() => window.open('mailto:support@example.com')}
                            className="min-w-[120px]">
                            联系支持
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;
