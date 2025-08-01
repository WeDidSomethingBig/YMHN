package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class PerformanceListResponse {
    private Integer nextPage;
    private Integer size;
    private List<PerformanceResponse> performanceList;
} 