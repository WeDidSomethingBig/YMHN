package com.ssafy.YMHN.domain.ticketing.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class RoundDetailDto {
    private Long roundId;
    private Long roundNum;
    private LocalDateTime ticketingDatetime;
    private LocalDateTime openStart;
    private LocalDateTime openEnd;
} 