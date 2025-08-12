package com.ssafy.YMHN.domain.ticketing.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class RoundDetailDto {
    private Long roundId;
    private Long roundNum;
    private String ticketingDatetime;
    private String openStart;
    private String openEnd;
} 