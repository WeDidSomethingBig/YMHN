package com.ssafy.YMHN.domain.performance.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PerformanceSearchRequest {
    private String order; // latest, rank, null
    private Integer page = 0;
    private Integer size = 10;
    private String genre; // musical, play, all
    private String type; // page, name
    private String name; // 이름 검색용
    private String state; // active, inactive
} 