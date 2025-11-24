import React, { useState, useEffect } from 'react';
import { Form, InputNumber, Button, Space, message, Divider, Switch, Row, Col } from 'antd';
import { SettingOutlined, SaveOutlined, ReloadOutlined } from '@ant-design/icons';
import { TabContent } from './TabContent';
import { getSettings, saveSettings, resetSettings, Settings as SettingsType } from '../utils/settings';

export const PluginSettings: React.FC = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    // 加载设置
    useEffect(() => {
        const settings = getSettings();
        form.setFieldsValue(settings);
    }, [form]);

    // 保存设置
    const handleSave = async (values: SettingsType) => {
        setLoading(true);
        try {
            saveSettings(values);
            message.success('设置保存成功');
        } catch (error) {
            message.error('设置保存失败: ' + (error instanceof Error ? error.message : String(error)));
        } finally {
            setLoading(false);
        }
    };

    // 重置设置
    const handleReset = () => {
        try {
            resetSettings();
            const defaultSettings = getSettings();
            form.setFieldsValue(defaultSettings);
            message.success('设置已重置为默认值');
        } catch (error) {
            message.error('重置失败: ' + (error instanceof Error ? error.message : String(error)));
        }
    };

    return (
        <TabContent icon={<SettingOutlined />} title="插件设置" contentBackground="#ffffff">
            <Form form={form} layout="vertical" onFinish={handleSave} autoComplete="off" style={{ padding: '16px' }}>
                <Row gutter={16}>
                    <Col span={8}>
                        <Form.Item
                            label="最大并发数"
                            name="maxConcurrency"
                            rules={[
                                { required: true, message: '请输入并发数' },
                                { type: 'number', min: 1, max: 10, message: '并发数范围 1-10' }
                            ]}
                            extra="同时请求数量"
                        >
                            <InputNumber min={1} max={10} className="w-full" size="large" />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item
                            label="失败重试次数"
                            name="retryCount"
                            rules={[
                                { required: true, message: '请输入重试次数' },
                                { type: 'number', min: 0, max: 10, message: '重试次数范围 0-10' }
                            ]}
                            extra="失败后重试"
                        >
                            <InputNumber min={0} max={10} className="w-full" size="large" />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item
                            label="请求间隔 (毫秒)"
                            name="delayBetweenRequests"
                            rules={[
                                { required: true, message: '请输入请求间隔' },
                                { type: 'number', min: 0, max: 10000, message: '请求间隔范围 0-10000ms' }
                            ]}
                            extra="延迟时间"
                        >
                            <InputNumber min={0} max={10000} step={100} className="w-full" size="large" />
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item label="智能退避" name="enableAutoBackoff" valuePropName="checked" extra="启用后,遇到 429 错误会自动降低请求速度">
                    <Switch />
                </Form.Item>

                <Divider />

                <Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading} size="large">
                            保存设置
                        </Button>
                        <Button icon={<ReloadOutlined />} onClick={handleReset} size="large">
                            重置为默认值
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </TabContent>
    );
};
