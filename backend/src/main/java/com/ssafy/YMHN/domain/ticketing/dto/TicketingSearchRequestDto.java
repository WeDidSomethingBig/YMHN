package com.ssafy.YMHN.domain.ticketing.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TicketingSearchRequestDto {
    private String type; // "date" 또는 "name"
    private Integer year;
    private Integer month;
    private Integer day;
    private String name;
} 