package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class PerformanceRecommendationResponse {
    private List<PerformanceResponse> recommendationList;
} 