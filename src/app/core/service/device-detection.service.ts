import { Injectable } from '@angular/core';

export interface DeviceInfo {
  isAndroid: boolean;
  isIOS: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  browser: string;
  os: string;
  osVersion: string;
  userAgent: string;
}

@Injectable({
  providedIn: 'root',
})
export class DeviceDetectionService {
  private deviceInfo: DeviceInfo;

  constructor() {
    this.deviceInfo = this.detectDevice();
  }

  /**
   * Obtiene la información completa del dispositivo
   */
  getDeviceInfo(): DeviceInfo {
    return this.deviceInfo;
  }

  /**
   * Verifica si el dispositivo es Android
   */
  isAndroid(): boolean {
    return this.deviceInfo.isAndroid;
  }

  /**
   * Verifica si el dispositivo es iOS (iPhone, iPad, iPod)
   */
  isIOS(): boolean {
    return this.deviceInfo.isIOS;
  }

  /**
   * Verifica si el dispositivo es móvil (Android o iOS)
   */
  isMobile(): boolean {
    return this.deviceInfo.isMobile;
  }

  /**
   * Verifica si el dispositivo es una tablet
   */
  isTablet(): boolean {
    return this.deviceInfo.isTablet;
  }

  /**
   * Verifica si el dispositivo es desktop
   */
  isDesktop(): boolean {
    return this.deviceInfo.isDesktop;
  }

  /**
   * Obtiene el nombre del navegador
   */
  getBrowser(): string {
    return this.deviceInfo.browser;
  }

  /**
   * Obtiene el sistema operativo
   */
  getOS(): string {
    return this.deviceInfo.os;
  }

  /**
   * Obtiene la versión del sistema operativo
   */
  getOSVersion(): string {
    return this.deviceInfo.osVersion;
  }

  /**
   * Detecta toda la información del dispositivo
   */
  private detectDevice(): DeviceInfo {
    const ua = navigator.userAgent;
    const isAndroid = /android/i.test(ua);
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    const isTablet = this.detectTablet(ua);
    const isMobile = (isAndroid || isIOS) && !isTablet;
    const isDesktop = !isMobile && !isTablet;

    return {
      isAndroid,
      isIOS,
      isMobile,
      isTablet,
      isDesktop,
      browser: this.detectBrowser(ua),
      os: this.detectOS(ua),
      osVersion: this.detectOSVersion(ua),
      userAgent: ua,
    };
  }

  /**
   * Detecta si el dispositivo es una tablet
   */
  private detectTablet(ua: string): boolean {
    // iPad
    if (/iPad/.test(ua)) {
      return true;
    }

    // iPad con iOS 13+ (se identifica como Mac)
    if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) {
      return true;
    }

    // Android tablets
    if (/android/i.test(ua) && !/mobile/i.test(ua)) {
      return true;
    }

    return false;
  }

  /**
   * Detecta el navegador
   */
  private detectBrowser(ua: string): string {
    if (/chrome|chromium|crios/i.test(ua) && !/edg/i.test(ua)) {
      return 'Chrome';
    } else if (/firefox|fxios/i.test(ua)) {
      return 'Firefox';
    } else if (/safari/i.test(ua) && !/chrome|chromium|crios/i.test(ua)) {
      return 'Safari';
    } else if (/edg/i.test(ua)) {
      return 'Edge';
    } else if (/opr\//i.test(ua)) {
      return 'Opera';
    } else if (/trident/i.test(ua)) {
      return 'Internet Explorer';
    }
    return 'Unknown';
  }

  /**
   * Detecta el sistema operativo
   */
  private detectOS(ua: string): string {
    if (/android/i.test(ua)) {
      return 'Android';
    } else if (/iPad|iPhone|iPod/.test(ua)) {
      return 'iOS';
    } else if (/Win/i.test(ua)) {
      return 'Windows';
    } else if (/Mac/i.test(ua)) {
      return 'macOS';
    } else if (/Linux/i.test(ua)) {
      return 'Linux';
    }
    return 'Unknown';
  }

  /**
   * Detecta la versión del sistema operativo
   */
  private detectOSVersion(ua: string): string {
    let version = 'Unknown';

    // Android
    const androidMatch = ua.match(/Android\s+([\d.]+)/i);
    if (androidMatch) {
      return androidMatch[1];
    }

    // iOS
    const iosMatch = ua.match(/OS\s+([\d_]+)/i);
    if (iosMatch) {
      return iosMatch[1].replace(/_/g, '.');
    }

    // Windows
    const windowsMatch = ua.match(/Windows NT\s+([\d.]+)/i);
    if (windowsMatch) {
      return windowsMatch[1];
    }

    // macOS
    const macMatch = ua.match(/Mac OS X\s+([\d_]+)/i);
    if (macMatch) {
      return macMatch[1].replace(/_/g, '.');
    }

    return version;
  }

  /**
   * Verifica si el dispositivo está en modo horizontal
   */
  isLandscape(): boolean {
    return window.innerWidth > window.innerHeight;
  }

  /**
   * Verifica si el dispositivo está en modo vertical
   */
  isPortrait(): boolean {
    return window.innerHeight > window.innerWidth;
  }

  /**
   * Obtiene el ancho de la pantalla
   */
  getScreenWidth(): number {
    return window.screen.width;
  }

  /**
   * Obtiene el alto de la pantalla
   */
  getScreenHeight(): number {
    return window.screen.height;
  }
}
