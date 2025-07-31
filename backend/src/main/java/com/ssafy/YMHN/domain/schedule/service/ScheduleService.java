package com.ssafy.YMHN.domain.schedule.service;

import com.ssafy.YMHN.domain.schedule.dto.DayScheduleResponseDto;
import com.ssafy.YMHN.domain.schedule.dto.MonthlyScheduleResponseDto;
import com.ssafy.YMHN.domain.schedule.dto.ScheduleResponseDto;
import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import com.ssafy.YMHN.domain.schedule.repository.ScheduleRepository;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ScheduleService {
    
    private final ScheduleRepository scheduleRepository;
    
    public MonthlyScheduleResponseDto getMonthlySchedules(Long memberId, String dateParam) {
        // dateParam 파싱 (YYYYMM 형식)
        YearMonth yearMonth;
        try {
            yearMonth = YearMonth.parse(dateParam, DateTimeFormatter.ofPattern("yyyyMM"));
        } catch (DateTimeParseException e) {
            throw new BaseException(ErrorCode.INVALID_INPUT_VALUE);
        }
        
        // 해당 월의 시작과 끝 날짜 계산
        LocalDateTime startDate = yearMonth.atDay(1).atStartOfDay();
        LocalDateTime endDate = yearMonth.atEndOfMonth().atTime(23, 59, 59);
        
        // 스케줄 조회
        List<Schedule> schedules = scheduleRepository.findByMemberIdAndMonth(memberId, startDate, endDate);
        
        // 날짜별로 그룹화
        Map<LocalDate, List<Schedule>> schedulesByDate = schedules.stream()
                .collect(Collectors.groupingBy(schedule -> schedule.getDatetime().toLocalDate()));
        
        // 응답 DTO 생성
        List<DayScheduleResponseDto> dayList = schedulesByDate.entrySet().stream()
                .map(entry -> {
                    LocalDate date = entry.getKey();
                    List<Schedule> daySchedules = entry.getValue();
                    
                    // 시간순으로 정렬
                    List<ScheduleResponseDto> scheduleDtos = daySchedules.stream()
                            .sorted((s1, s2) -> s1.getDatetime().compareTo(s2.getDatetime()))
                            .map(ScheduleResponseDto::from)
                            .collect(Collectors.toList());
                    
                    return DayScheduleResponseDto.of(date, scheduleDtos);
                })
                .sorted((d1, d2) -> {
                    LocalDate date1 = LocalDate.parse(d1.getDate(), DateTimeFormatter.ofPattern("yyyy.M.d"));
                    LocalDate date2 = LocalDate.parse(d2.getDate(), DateTimeFormatter.ofPattern("yyyy.M.d"));
                    return date1.compareTo(date2);
                })
                .collect(Collectors.toList());
        
        return MonthlyScheduleResponseDto.builder()
                .dayList(dayList)
                .build();
    }
} 