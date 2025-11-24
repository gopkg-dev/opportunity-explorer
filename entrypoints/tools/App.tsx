import React from 'react';
import { Layout, Tabs } from 'antd';
import { DatabaseOutlined, ApiOutlined, ThunderboltOutlined, InfoCircleOutlined, SettingOutlined } from '@ant-design/icons';
import { BrowseTreeTester } from './components/BrowseTreeTester';
import { CategoryDataCollector } from './components/CategoryDataCollector';
import { ApiTester } from './components/ApiTester';
import { About } from './components/About';
import { PluginSettings } from './components/PluginSettings';

const { Content } = Layout;

const App: React.FC = () => {
    return (
        <Layout style={{ minHeight: '100vh', height: '100vh', overflow: 'hidden' }}>
            <style>{`
                .ant-tabs-left > .ant-tabs-content-holder > .ant-tabs-content > .ant-tabs-tabpane {
                    padding-left: 0 !important;
                }
            `}</style>
            <Content style={{ background: '#ffffff', height: '100vh', overflow: 'hidden' }}>
                <Tabs
                    type="card"
                    defaultActiveKey="crawler"
                    tabPosition="left"
                    animated={{ inkBar: true, tabPane: true }}
                    centered={true}
                    className="h-full"
                    tabBarGutter={8}
                    tabBarStyle={{ paddingTop: 8, marginLeft: 8 }}
                    items={[
                        {
                            key: 'crawler',
                            label: '分类数据',
                            icon: <DatabaseOutlined />,
                            children: <CategoryDataCollector />
                        },
                        {
                            key: 'tester',
                            label: '商机浏览',
                            icon: <ApiOutlined />,
                            children: <BrowseTreeTester />
                        },
                        {
                            key: 'apitest',
                            label: '接口测试',
                            icon: <ThunderboltOutlined />,
                            children: <ApiTester />
                        },
                        {
                            key: 'settings',
                            label: '插件设置',
                            icon: <SettingOutlined />,
                            children: <PluginSettings />
                        },
                        {
                            key: 'about',
                            label: '关于插件',
                            icon: <InfoCircleOutlined />,
                            children: <About />
                        }
                    ]}
                />
            </Content>
        </Layout>
    );
};

export default App;
