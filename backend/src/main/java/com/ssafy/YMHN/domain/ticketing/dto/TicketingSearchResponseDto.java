package com.ssafy.YMHN.domain.ticketing.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class TicketingSearchResponseDto {
    private List<PerformanceRoundDto> performanceList;
} 