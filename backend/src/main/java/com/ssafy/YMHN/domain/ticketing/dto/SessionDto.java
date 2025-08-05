package com.ssafy.YMHN.domain.ticketing.dto;

import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class SessionDto {
    private Long sessionId;
    private LocalDateTime datetime;
    private Long performanceId;
    private String actorList;
    private TicketingState ticketingState;
} 