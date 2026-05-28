import React from 'react';
import { Layout, Tabs, App as AntApp } from 'antd';
import { DatabaseOutlined, ApiOutlined, ThunderboltOutlined, InfoCircleOutlined, FileTextOutlined, CloudDownloadOutlined } from '@ant-design/icons';
import { BrowseTreeTester } from './pages/BrowseTreeTester';
import { CategoryCrawler } from './pages/CategoryCrawler';
import { ApiTester } from './pages/ApiTester';
import { About } from './pages/About';
import { WorkLog } from './pages/WorkLog';
import { DataCrawler } from './pages/DataCrawler';

const { Content } = Layout;

const App: React.FC = () => {
    return (
        <AntApp>
            <Layout style={{ minHeight: '100vh', height: '100vh', overflow: 'hidden' }}>
                <style>{`
                    .ant-tabs-left > .ant-tabs-content-holder > .ant-tabs-content > .ant-tabs-tabpane {
                        padding-left: 0 !important;
                    }
                `}</style>
                <Content style={{ background: '#ffffff', height: '100vh', overflow: 'hidden' }}>
                    <Tabs
                        type="card"
                        defaultActiveKey="category"
                        tabPosition="left"
                        animated={{ inkBar: true, tabPane: true }}
                        destroyOnHidden={false}
                        centered={true}
                        style={{ height: '100vh' }}
                        tabBarGutter={8}
                        tabBarStyle={{ paddingTop: 8, marginLeft: 8 }}
                        items={[
                            {
                                key: 'category',
                                label: '分类数据',
                                icon: <DatabaseOutlined />,
                                children: <CategoryCrawler />
                            },
                            {
                                key: 'datacrawler',
                                label: '数据采集',
                                icon: <CloudDownloadOutlined />,
                                children: <DataCrawler />
                            },
                            {
                                key: 'worklog',
                                label: '工作日志',
                                icon: <FileTextOutlined />,
                                children: <WorkLog />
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
                                key: 'about',
                                label: '关于插件',
                                icon: <InfoCircleOutlined />,
                                children: <About />
                            }
                        ]}
                    />
                </Content>
            </Layout>
        </AntApp>
    );
};

export default App;
