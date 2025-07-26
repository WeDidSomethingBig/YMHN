package com.ssafy.YMHN.domain.performance.entity;

import lombok.Getter;

@Getter
public enum PerformanceState {
    UPCOMING("공연예정"),
    ONGOING("공연중"),
    ENDED("공연완료"),
    OPEN_RUN("오픈런"),
    LIMITED_RUN("리미티드런"),
    CLOSING_SOON("마감임박");

    private final String label;

    PerformanceState(String label) {
        this.label = label;
    }
}
