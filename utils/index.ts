export * from './logging';
export * from './dayjs';

export const getCurrencySymbol = (currency: string) => {
    switch (currency) {
        case 'CNY':
            return '¥';
        case 'USD':
            return '$';
        default:
            return currency;
    }
};

/**
 * Get the mall name of the current page
 * @returns The mall name of the current page
 */
export const getContentMallName = () => {
    const element = document.querySelector('div[class^="account-info_mallInfo__"]');
    if (element && element.textContent) {
        return element.textContent.trim();
    }
    return '';
};

/**
 * 延迟指定的时间
 * @param ms 延迟的毫秒数
 * @returns Promise<void>
 */
export const delay = (ms: number): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
};

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const randomDelay = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1) + min);

/**
 * 将数组拆分为指定大小的多个数组
 * @param array
 * @param size
 * @returns 拆分后的数组
 */
export const chunk = <T>(array: T[], size: number): T[][] => {
    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
};
