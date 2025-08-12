import { simpleImageCache } from "./simpleImageCache";

// 간단한 캐시 디버깅 도구
export class SimpleCacheDebugger {
  private static isEnabled = process.env.NODE_ENV === "development";

  // 캐시 상태 출력
  public static logCacheStatus(): void {
    if (!this.isEnabled) return;

    const stats = simpleImageCache.getStats();
    console.group("🖼️ Simple Image Cache Status");
    console.log("Cache Size:", stats.size);
    console.log("Max Size:", stats.maxSize);
    console.log("Usage:", `${stats.usage.toFixed(1)}%`);
    console.groupEnd();
  }

  // 캐시된 이미지 목록 출력
  public static logCachedImages(): void {
    if (!this.isEnabled) return;

    console.group("📋 Cached Images");
    console.log("Total cached images:", simpleImageCache.size());
    console.groupEnd();
  }

  // 캐시 정리
  public static clearCache(): void {
    if (!this.isEnabled) return;

    simpleImageCache.clear();
    console.log("🗑️ Cache cleared successfully");
  }

  // 전체 디버그 정보 출력
  public static debugAll(): void {
    if (!this.isEnabled) return;

    console.group("🔍 Simple Cache Debug Information");
    this.logCacheStatus();
    this.logCachedImages();
    console.groupEnd();
  }

  // 개발자 도구 활성화
  public static enableDevTools(): void {
    if (!this.isEnabled) return;

    // 전역 객체에 디버거 추가
    (window as any).simpleCacheDebugger = {
      logStatus: () => this.logCacheStatus(),
      logImages: () => this.logCachedImages(),
      debugAll: () => this.debugAll(),
      clearCache: () => this.clearCache(),
      getStats: () => simpleImageCache.getStats(),
    };

    console.log("🛠️ Simple Cache Debugger enabled!");
    console.log("Use window.simpleCacheDebugger to access debug functions");
    console.log("Example: window.simpleCacheDebugger.debugAll()");
  }
}

// 개발 환경에서 자동으로 디버거 활성화
if (process.env.NODE_ENV === "development") {
  SimpleCacheDebugger.enableDevTools();
}
