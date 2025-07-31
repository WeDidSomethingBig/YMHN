package com.ssafy.YMHN.domain.schedule.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.schedule.dto.MonthlyScheduleResponseDto;
import com.ssafy.YMHN.domain.schedule.service.ScheduleService;
import com.ssafy.YMHN.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/schedules")
@RequiredArgsConstructor
public class ScheduleController {
    
    private final ScheduleService scheduleService;
    
    @GetMapping
    public ApiResponse<MonthlyScheduleResponseDto> getMonthlySchedules(
            @RequestParam String date,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        
        if (userDetails == null) {
            throw new IllegalArgumentException("인증되지 않은 사용자입니다.");
        }
        
        Long memberId = userDetails.getId();
        MonthlyScheduleResponseDto response = scheduleService.getMonthlySchedules(memberId, date);
        return ApiResponse.success(response);
    }
} 