package com.ssafy.YMHN.domain.schedule.entity;

import lombok.Getter;

@Getter
public enum ScheduleType {
    PERFORMANCE("관람"), TICKETING("티켓팅"), PERSONAL("개인"), SEND("양도");
    private final String label;

    ScheduleType(String label) {
        this.label = label;
    }
}
