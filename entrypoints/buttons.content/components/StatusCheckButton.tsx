import { sendMessage } from '@/message';
import { CheckCircleOutlined, CloseCircleOutlined, LoadingOutlined } from '@ant-design/icons';
import { App, FloatButton, message } from 'antd';
import pTimeout from 'p-timeout';
import { useEffect, useState } from 'react';

export const StatusCheckButton = () => {
    const { message } = App.useApp();

    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    const [manifest, setManifest] = useState<Browser.runtime.ManifestV3>();

    useEffect(() => {
        const checkLoaded = async () => {
            try {
                const res = await pTimeout(sendMessage('getManifest'), {
                    milliseconds: 3000
                });
                setManifest(res);
                setIsLoaded(true);
                setHasError(false);
            } catch (error) {
                iLog('插件加载失败:', error);
                setHasError(true);
                setIsLoaded(false);
                message.error('插件加载失败:请尝试清理店铺缓存后重新打开', 0);
            }
        };

        // 立即执行一次检查
        checkLoaded();

        // 每5秒检查一次
        const intervalId = setInterval(checkLoaded, 5000);

        // 清理函数
        return () => clearInterval(intervalId);
    }, []);

    const getStatusIcon = () => {
        if (hasError) {
            return <CloseCircleOutlined style={{ color: '#ff4d4f' }} />;
        }
        if (isLoaded) {
            return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
        }
        return <LoadingOutlined style={{ color: '#1890ff' }} />;
    };

    const getStatusText = () => {
        if (hasError) {
            return '插件加载失败';
        }
        if (isLoaded) {
            return `插件加载成功, 版本: v${manifest?.version}`;
        }
        return '插件加载中...';
    };

    return (
        <>
            <FloatButton
                shape="square"
                type="default"
                icon={getStatusIcon()}
                tooltip={{ title: getStatusText(), placement: 'left' }}
            />
            <FloatButton description={manifest?.version} tooltip={{ title: getStatusText(), placement: 'left' }} />
        </>
    );
};
