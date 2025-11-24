import { iLog } from '@/utils/logging';
import './message';

export default defineBackground(() => {
    iLog('Hello background!', { id: browser.runtime.id });
});
