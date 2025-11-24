import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// See https://wxt.dev/api/config.html
export default defineConfig({
    modules: ['@wxt-dev/module-react'],
    manifestVersion: 3,
    manifest: {
        name: '商机探测器数据同步',
        description: '同步商机探测器数据到本地数据库',
        author: {
            email: 'asin1@aliyun.com'
        },
        action: {},
        permissions: ['tabs', 'activeTab', 'scripting', 'storage', 'alarms', 'declarativeNetRequest'],
        host_permissions: ['https://*/*', 'http://*/*'],
        declarative_net_request: {
            rule_resources: [
                {
                    id: 'rules1',
                    enabled: true,
                    path: 'rules/rule1.json'
                },
                {
                    id: 'rules2',
                    enabled: true,
                    path: 'rules/rule2.json'
                }
            ]
        }
    },
    vite: () => ({
        plugins: [tailwindcss()]
    })
});
