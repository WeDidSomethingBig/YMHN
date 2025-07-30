package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PerformanceSearchRequest {
    private String order; // latest, rank, null
    private Integer page;
    private Integer size;
    private String genre; // musical, play, all
    private String type; // page, name
    private String name; // 이름 검색용
    private String state; // active, inactive
} 