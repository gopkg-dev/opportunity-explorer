import { onMessage } from '@/message';
import { wLog, eLog, sLog } from '@/utils/logging';

browser.action.onClicked.addListener(async () => {
    await openToolsWindow();
});

onMessage('getManifest', async (): Promise<Browser.runtime.ManifestV3> => {
    return browser.runtime.getManifest() as Browser.runtime.ManifestV3;
});

async function findToolsWindow(): Promise<number | null> {
    const urlPrefix = browser.runtime.getURL('/tools.html');
    try {
        const windows = await browser.windows.getAll({
            populate: true,
            windowTypes: ['popup']
        });
        for (const window of windows) {
            if (window.tabs?.some((tab) => tab.url?.startsWith(urlPrefix))) {
                return window.id || null;
            }
        }
    } catch (error) {
        wLog('查找工具窗口时出错:', error);
    }
    return null;
}

async function openToolsWindow() {
    const url = browser.runtime.getURL('/tools.html');
    const existingWindowId = await findToolsWindow();
    if (existingWindowId) {
        await browser.windows.update(existingWindowId, { focused: true });
        return;
    }
    await browser.windows.create({
        url,
        type: 'popup',
        focused: true,
        width: 1200,
        height: 800
    });
}

onMessage('openTools', async (): Promise<void> => {
    await openToolsWindow();
});