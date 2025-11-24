// 引入 dayjs 和插件
import dayjs, { Dayjs } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import 'dayjs/locale/zh-cn';

// 设置默认语言为中文
dayjs.locale('zh-cn');

// 加载插件
dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * 格式化时间戳为中国时间（北京时间，UTC+8）
 * @param timestamp - 毫秒时间戳
 * @returns 格式化后的时间字符串 (YYYY-MM-DD HH:mm)
 */
export function formatTimestampToChinaTime(timestamp: number): string {
    return dayjs(timestamp).tz('Asia/Shanghai').format('YYYY-MM-DD HH:mm'); // 格式化输出
}

/**
 * 格式化时间戳
 * @param timestamp - 毫秒时间戳
 */
export function formatTimestamp(timestamp: number): Dayjs {
    return dayjs(timestamp).tz('Asia/Shanghai'); // 转换为中国时区
}

/**
 * 获取指定时间范围内的每天的开始时间和结束时间
 * @param {Dayjs} startTime - 开始时间（Dayjs 类型）
 * @param {Dayjs} endTime - 结束时间（Dayjs 类型）
 * @returns {Array<{dayStart: Dayjs, dayEnd: Dayjs}>} - 包含每天开始和结束时间的数组
 */
export function getDaysInRange(startTime: Dayjs, endTime: Dayjs): Array<{ dayStart: Dayjs; dayEnd: Dayjs }> {
    const daysInRange = [];
    let currentDay = startTime.startOf('day');
    while (currentDay.isBefore(endTime) || currentDay.isSame(endTime, 'day')) {
        const dayStart = currentDay.startOf('day');
        const dayEnd = currentDay.endOf('day');
        daysInRange.push({ dayStart, dayEnd });
        currentDay = currentDay.add(1, 'day');
    }
    return daysInRange;
}
