package com.ssafy.YMHN.domain.performance.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class PerformanceDetailRequest {
    private String type; // date, cast
    private List<String> actor; // 배우 이름 리스트
    private List<String> character; // 배역 이름 리스트
} 