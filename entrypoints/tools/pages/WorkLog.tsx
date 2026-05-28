import React from 'react';
import { Card, Empty } from 'antd';
import { FileTextOutlined } from '@ant-design/icons';
import { TabContent } from '../components/TabContent';

export const WorkLog: React.FC = () => {
    return (
        <TabContent icon={<FileTextOutlined />} title="工作日志" contentBackground="#ffffff">
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 16 }}>
                <Card type="inner" title="日志记录">
                    <Empty description="工作日志功能待开发" />
                </Card>
            </div>
        </TabContent>
    );
};
