import { simpleImageCache } from "./simpleImageCache";

// 간단한 캐시 디버깅 도구
export class SimpleCacheDebugger {
  private static isEnabled = process.env.NODE_ENV === "development";

  // 캐시 상태 출력
  public static logCacheStatus(): {
    size: number;
    maxSize: number;
    usage: number;
  } {
    if (!this.isEnabled) {
      return { size: 0, maxSize: 0, usage: 0 };
    }

    const stats = simpleImageCache.getStats();
    return {
      size: stats.size,
      maxSize: stats.maxSize,
      usage: (stats.size / stats.maxSize) * 100,
    };
  }

  // 캐시된 이미지 목록 출력
  public static logCachedImages(): number {
    if (!this.isEnabled) return 0;

    return simpleImageCache.size();
  }

  // 캐시 정리
  public static clearCache(): string {
    if (!this.isEnabled) return "Cache debugger is disabled";

    simpleImageCache.clear();
    return "Cache cleared successfully";
  }

  // 전체 디버그 정보 출력
  public static debugAll(): void {
    if (!this.isEnabled) return;

    this.logCacheStatus();
    this.logCachedImages();
  }

  // 개발자 도구 활성화
  public static enableDevTools(): void {
    if (!this.isEnabled) return;

    // 전역 객체에 디버거 함수들을 추가
    (window as any).simpleCacheDebugger = {
      debugAll: this.debugAll,
      getStats: this.logCacheStatus,
      getCacheSize: this.logCachedImages,
      clearCache: this.clearCache,
    };
  }
}

// 개발 환경에서 자동으로 디버거 활성화
if (process.env.NODE_ENV === "development") {
  SimpleCacheDebugger.enableDevTools();
}
