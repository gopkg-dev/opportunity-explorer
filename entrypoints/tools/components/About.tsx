import { InfoCircleOutlined } from '@ant-design/icons';
import { TabContent } from './TabContent';
import { Descriptions } from 'antd';

export const About: React.FC = () => {
    const pluginManifest = browser.runtime.getManifest() as Browser.runtime.ManifestV3;
    return (
        <TabContent icon={<InfoCircleOutlined />} title="关于插件" contentBackground="#ffffff">
            <div className="flex flex-col items-center justify-center" style={{ minHeight: 'calc(100vh - 150px)' }}>
                <Descriptions column={1} bordered>
                    <Descriptions.Item label="插件名称">{pluginManifest.name}</Descriptions.Item>
                    <Descriptions.Item label="插件版本">v{pluginManifest.version}</Descriptions.Item>
                    <Descriptions.Item label="联系邮箱">{pluginManifest.author?.email}</Descriptions.Item>
                    <Descriptions.Item label="插件描述">{pluginManifest.description}</Descriptions.Item>
                </Descriptions>
            </div>
        </TabContent>
    );
};
