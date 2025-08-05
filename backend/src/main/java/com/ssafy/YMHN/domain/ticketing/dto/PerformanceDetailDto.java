package com.ssafy.YMHN.domain.ticketing.dto;

import com.ssafy.YMHN.domain.performance.entity.PerformanceState;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Builder
public class PerformanceDetailDto {
    private Long performanceId;
    private String name;
    private String kopisId;
    private String poster;
    private String place;
    private LocalDateTime startDatetime;
    private LocalDateTime endDatetime;
    private String genre;
    private String cast;
    private String runtime;
    private String enterprise;
    private String price;
    private PerformanceState state;
    private Integer performanceRank;
    private List<String> infoImages;
    private Boolean isPreferred;
    private List<PlatformDto> platforms;
} 