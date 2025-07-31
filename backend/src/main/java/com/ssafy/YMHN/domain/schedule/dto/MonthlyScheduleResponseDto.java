package com.ssafy.YMHN.domain.schedule.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class MonthlyScheduleResponseDto {
    private List<DayScheduleResponseDto> dayList;
} 