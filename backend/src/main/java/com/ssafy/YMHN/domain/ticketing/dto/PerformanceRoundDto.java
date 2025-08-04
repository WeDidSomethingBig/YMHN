package com.ssafy.YMHN.domain.ticketing.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class PerformanceRoundDto {
    // Round 정보
    private Long roundId;
    private LocalDateTime ticketingDatetime;
    private Long roundNum;
    private Long performanceId;
    
    // Performance 정보
    private String name;
    private String kopisId;
    private String poster;
    private String place;
    private LocalDateTime startDatetime;
    private LocalDateTime endDatetime;
    
    // 선호 여부
    private Boolean isPreferred;
} 