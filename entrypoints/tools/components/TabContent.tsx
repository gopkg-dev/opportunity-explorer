import React from 'react';
import { Card, Space } from 'antd';

interface TabContentProps {
    /** 标题图标 */
    icon?: React.ReactNode;
    /** 标题文本 */
    title: string;
    /** 额外的头部内容 (如 Tag、按钮等) */
    extra?: React.ReactNode;
    /** 内容区域 */
    children: React.ReactNode;
    /** 内容区域背景色 */
    contentBackground?: string;
}

export const TabContent: React.FC<TabContentProps> = ({ icon, title, extra, children, contentBackground = '#ffffff' }) => {
    return (
        <Card
            title={
                <Space align="center">
                    {icon}
                    {title}
                </Space>
            }
            extra={extra}
            style={{
                border: 'none',
                background: contentBackground,
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
            }}
            styles={{
                body: {
                    padding: '8px',
                    flex: 1,
                    minHeight: 0,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                }
            }}
        >
            {children}
        </Card>
    );
};
