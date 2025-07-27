package com.ssafy.YMHN.domain.performance.entity;

import lombok.Getter;

@Getter
public enum TicketingState {
    NONE("미선택"), WISH("티켓팅 예정"), OWNED("보유중");
    private final String label;
    TicketingState(String label) {
        this.label = label;
    }
}
