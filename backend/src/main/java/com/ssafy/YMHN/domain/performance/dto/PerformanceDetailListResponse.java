package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class PerformanceDetailListResponse {
    private PerformanceDetailResponse performance;
    private List<RoundResponse> roundList;
    private List<RoleResponse> roleList;
} 