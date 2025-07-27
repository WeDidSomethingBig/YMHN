package com.ssafy.YMHN.domain.ticket.entity;

import lombok.Getter;

@Getter
public enum TicketType {
    PURCHASE("직접 예매"), SEND("양도"), ACCEPT("양수");
    private final String label;

    TicketType(String label) {
        this.label = label;
    }
}
