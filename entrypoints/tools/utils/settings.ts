/**
 * 插件设置管理
 */

const SETTINGS_KEY = 'opportunity-explorer-settings';

export interface Settings {
    marketplaceId: string;
    maxConcurrency: number;
    retryCount: number;
    delayBetweenRequests: number;
    enableAutoBackoff: boolean;
}

const DEFAULT_SETTINGS: Settings = {
    marketplaceId: 'ATVPDKIKX0DER', // 美国站
    maxConcurrency: 3, // 并发数
    retryCount: 3, // 重试次数
    delayBetweenRequests: 500, // 请求间隔(ms)
    enableAutoBackoff: true // 启用智能退避
};

/**
 * 获取设置
 */
export const getSettings = (): Settings => {
    try {
        const stored = localStorage.getItem(SETTINGS_KEY);
        if (stored) {
            return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
        }
    } catch (error) {
        console.error('获取设置失败:', error);
    }
    return DEFAULT_SETTINGS;
};

/**
 * 保存设置
 */
export const saveSettings = (settings: Partial<Settings>): void => {
    try {
        const current = getSettings();
        const updated = { ...current, ...settings };
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    } catch (error) {
        console.error('保存设置失败:', error);
        throw error;
    }
};

/**
 * 重置设置
 */
export const resetSettings = (): void => {
    try {
        localStorage.removeItem(SETTINGS_KEY);
    } catch (error) {
        console.error('重置设置失败:', error);
        throw error;
    }
};
