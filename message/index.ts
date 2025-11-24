import { defineExtensionMessaging } from '@webext-core/messaging';

// Background 通信协议
interface BackgroundProtocol {
    openTools(): Promise<void>;
    getManifest(): Promise<Browser.runtime.ManifestV3>;
}

// Extension messaging (ISOLATED world <-> Background)
export const { sendMessage, onMessage } = defineExtensionMessaging<BackgroundProtocol>();

