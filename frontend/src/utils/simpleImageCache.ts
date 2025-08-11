// 간단한 이미지 캐시 관리 유틸리티
export class SimpleImageCache {
  private static instance: SimpleImageCache;
  private cache: Map<string, string> = new Map();
  private readonly MAX_SIZE = 100;

  private constructor() {}

  public static getInstance(): SimpleImageCache {
    if (!SimpleImageCache.instance) {
      SimpleImageCache.instance = new SimpleImageCache();
    }
    return SimpleImageCache.instance;
  }

  // 이미지 캐시에 추가
  public add(key: string, objectURL: string): void {
    // 캐시 크기 제한 적용
    if (this.cache.size >= this.MAX_SIZE) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        const firstValue = this.cache.get(firstKey);
        if (firstValue) {
          URL.revokeObjectURL(firstValue);
        }
        this.cache.delete(firstKey);
      }
    }

    this.cache.set(key, objectURL);
  }

  // 캐시에서 이미지 가져오기
  public get(key: string): string | undefined {
    return this.cache.get(key);
  }

  // 캐시에 이미지가 있는지 확인
  public has(key: string): boolean {
    return this.cache.has(key);
  }

  // 특정 이미지 캐시 삭제
  public delete(key: string): boolean {
    const objectURL = this.cache.get(key);
    if (objectURL) {
      URL.revokeObjectURL(objectURL);
      return this.cache.delete(key);
    }
    return false;
  }

  // 캐시 전체 삭제
  public clear(): void {
    for (const objectURL of this.cache.values()) {
      URL.revokeObjectURL(objectURL);
    }
    this.cache.clear();
  }

  // 캐시 크기 반환
  public size(): number {
    return this.cache.size;
  }

  // 캐시 통계 정보
  public getStats(): { size: number; maxSize: number; usage: number } {
    return {
      size: this.cache.size,
      maxSize: this.MAX_SIZE,
      usage: (this.cache.size / this.MAX_SIZE) * 100,
    };
  }
}

// 싱글톤 인스턴스 내보내기
export const simpleImageCache = SimpleImageCache.getInstance();
