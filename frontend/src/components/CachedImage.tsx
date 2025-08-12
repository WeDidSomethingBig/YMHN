import React, { useState } from "react";

interface CachedImageProps {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
}

const CachedImage: React.FC<CachedImageProps> = ({
  src,
  alt,
  className,
  style,
  priority = false,
}) => {
  const [isLoading, setIsLoading] = useState(false); // 초기값을 false로 변경
  const [hasError, setHasError] = useState(false);

  // 로딩 중일 때 스켈레톤 UI 표시
  if (isLoading) {
    return (
      <div
        className={className}
        style={{
          ...style,
          backgroundColor: "#f0f0f0",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "200px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ color: "#999", fontSize: "14px" }}>이미지 로딩 중...</div>
        {/* 로딩 애니메이션 */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "-100%",
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
            animation: "loading 1.5s infinite",
          }}
        />
        <style>
          {`
            @keyframes loading {
              0% { left: -100%; }
              100% { left: 100%; }
            }
          `}
        </style>
      </div>
    );
  }

  // 에러 발생 시 에러 UI 표시
  if (hasError) {
    return (
      <div
        className={className}
        style={{
          ...style,
          backgroundColor: "#f8f8f8",
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "200px",
        }}
      >
        <div style={{ color: "#999", fontSize: "14px" }}>
          이미지를 불러올 수 없습니다
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || "이미지"}
      className={className}
      style={style}
      loading={priority ? "eager" : "lazy"}
      onLoadStart={() => {
        setIsLoading(true); // 이미지 로딩 시작 시 로딩 상태 활성화
      }}
      onLoad={() => {
        setIsLoading(false); // 이미지 로딩 완료 시 로딩 상태 비활성화
      }}
      onError={() => {
        console.error("이미지 로드 실패:", src);
        setHasError(true);
        setIsLoading(false);
      }}
    />
  );
};

export default CachedImage;
