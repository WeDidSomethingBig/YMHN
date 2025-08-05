package com.ssafy.YMHN.domain.schedule.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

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
    
    // 티켓 정보
    private String ticketId;
    private String seat;
    private String code;
    private String ticketName;
    private String phoneTail;
    private String ticketType;
    private String discountType;
    private String ticketNote;
    private String ticketImg;
} 