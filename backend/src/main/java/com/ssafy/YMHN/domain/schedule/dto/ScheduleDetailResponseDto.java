package com.ssafy.YMHN.domain.schedule.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScheduleDetailResponseDto {
    private String scheduleId;
    private String type;
    private String date;
    private String time;
    private String content;
    private String note;
    private String roundId;
    private String sessionId;
    private String performanceTitle;
    private String venue;
    private String casts;
    private String performanceId;
    private String poster;
    
    // 티켓 정보 리스트
    private List<TicketInfoDto> tickets;
} 