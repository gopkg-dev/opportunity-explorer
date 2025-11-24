import { StyleProvider } from '@ant-design/cssinjs';
import ReactDOM from 'react-dom/client';
import { App, ConfigProvider, FloatButton } from 'antd';
import '@ant-design/v5-patch-for-react-19';
import zhCN from 'antd/es/locale/zh_CN';
import { StatusCheckButton } from './components/StatusCheckButton';
import 'antd/dist/reset.css';
import './style.css';
import { HomeOutlined } from '@ant-design/icons';
import { sendMessage } from '@/message';

export default defineContentScript({
    matches: ['*://sellercentral.amazon.com/*'],
    cssInjectionMode: 'ui',
    async main(ctx) {
        const ui = await createShadowRootUi(ctx, {
            name: 'wxt-react-example',
            position: 'overlay',
            zIndex: 99999,
            inheritStyles: true,
            onMount: (container, shadow) => {
                const cssContainer = shadow.querySelector('head')!;
                const root = ReactDOM.createRoot(container);
                root.render(
                    <ConfigProvider
                        locale={zhCN}
                        getPopupContainer={() => container}
                        theme={{
                            token: { colorPrimary: '#fb7701' },
                            components: {
                                Message: {
                                    fontSize: 16
                                }
                            }
                        }}
                    >
                        <StyleProvider container={cssContainer}>
                            <App>
                                <FloatButton.Group shape="square" style={{ insetInlineEnd: 50 }}>
                                    <FloatButton icon={<HomeOutlined />} onClick={() => sendMessage('openTools')} />
                                    <StatusCheckButton />
                                </FloatButton.Group>
                            </App>
                        </StyleProvider>
                    </ConfigProvider>
                );
                return root;
            },
            onRemove: (root) => {
                root?.unmount();
            }
        });

        ui.mount();
    }
});
