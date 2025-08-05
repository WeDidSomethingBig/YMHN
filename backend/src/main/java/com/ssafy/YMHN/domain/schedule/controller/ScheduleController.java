package com.ssafy.YMHN.domain.schedule.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.schedule.dto.MonthlyScheduleResponseDto;
import com.ssafy.YMHN.domain.schedule.dto.ScheduleDetailResponseDto;
import com.ssafy.YMHN.domain.schedule.service.ScheduleService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/schedules")
@RequiredArgsConstructor
public class ScheduleController {
    
    private final ScheduleService scheduleService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<MonthlyScheduleResponseDto>> getMonthlySchedules(
            @RequestParam String date,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        
        if (userDetails == null) {
            throw new BaseException(ErrorCode.UNAUTHORIZED);
        }
        
        Long memberId = userDetails.getId();
        MonthlyScheduleResponseDto response = scheduleService.getMonthlySchedules(memberId, date);
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.success(ErrorCode.SCHEDULE_READ_SUCCESS, response));
    }
    
    @GetMapping("/personal/{scheduleId}")
    public ResponseEntity<ApiResponse<ScheduleDetailResponseDto>> getPersonalScheduleDetail(
            @PathVariable Long scheduleId,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        
        if (userDetails == null) {
            throw new BaseException(ErrorCode.UNAUTHORIZED);
        }
        
        Long memberId = userDetails.getId();
        ScheduleDetailResponseDto response = scheduleService.getPersonalScheduleDetail(memberId, scheduleId);
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.success(ErrorCode.SCHEDULE_READ_SUCCESS, response));
    }
    
    @GetMapping("/performance/{scheduleId}")
    public ResponseEntity<ApiResponse<ScheduleDetailResponseDto>> getPerformanceScheduleDetail(
            @PathVariable Long scheduleId,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        
        if (userDetails == null) {
            throw new BaseException(ErrorCode.UNAUTHORIZED);
        }
        
        Long memberId = userDetails.getId();
        ScheduleDetailResponseDto response = scheduleService.getPerformanceScheduleDetail(memberId, scheduleId);
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.success(ErrorCode.SCHEDULE_READ_SUCCESS, response));
    }
} 