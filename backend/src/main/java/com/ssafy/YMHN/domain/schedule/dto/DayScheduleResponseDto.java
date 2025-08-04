package com.ssafy.YMHN.domain.schedule.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Getter
@Builder
public class DayScheduleResponseDto {
    private String date;
    private String weekday;
    private List<ScheduleResponseDto> scheduleList;

    public static DayScheduleResponseDto of(LocalDate date, List<ScheduleResponseDto> scheduleList) {
        String dateStr = date.format(DateTimeFormatter.ofPattern("yyyy.M.d"));
        String weekday = date.getDayOfWeek().getDisplayName(java.time.format.TextStyle.FULL, java.util.Locale.KOREAN);
        
        return DayScheduleResponseDto.builder()
                .date(dateStr)
                .weekday(weekday)
                .scheduleList(scheduleList)
                .build();
    }
} 