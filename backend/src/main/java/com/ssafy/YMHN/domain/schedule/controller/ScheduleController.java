package com.ssafy.YMHN.domain.schedule.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.schedule.dto.MonthlyScheduleResponseDto;
import com.ssafy.YMHN.domain.schedule.dto.PersonalScheduleRequestDto;
import com.ssafy.YMHN.domain.schedule.dto.PersonalScheduleUpdateRequestDto;
import com.ssafy.YMHN.domain.schedule.dto.ScheduleDetailResponseDto;
import com.ssafy.YMHN.domain.schedule.service.ScheduleService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.MemberException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Slf4j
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

    /* 개인 일정 추가 */
    @PostMapping("/personal")
    public ResponseEntity<ApiResponse<?>> createPersonalSchedule(
            @Valid @RequestBody PersonalScheduleRequestDto requestDto,
            @AuthenticationPrincipal CustomUserDetails userDetails) {


        log.info("개인 일정 생성 요청 시작. 날짜: {}, 시간: {}, 내용: {}",
                requestDto.getDate(), requestDto.getTime(), requestDto.getContent());

        if (userDetails == null) {
            throw new MemberException(ErrorCode.UNAUTHORIZED);
        }

        Member member = userDetails.getMember();
        scheduleService.createPersonalSchedule(member, requestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SCHEDULE_ADD_SUCCESS, null));
    }
    
    /* 개인 일정 수정 */
    @PatchMapping("/personal/{scheduleId}")
    public ResponseEntity<ApiResponse<?>> updatePersonalSchedule(
            @PathVariable Long scheduleId,
            @Valid @RequestBody PersonalScheduleUpdateRequestDto requestDto,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        log.info("개인 일정 수정 요청 시작. 일정 ID: {}, 날짜: {}, 시간: {}, 내용: {}",
                scheduleId, requestDto.getDate(), requestDto.getTime(), requestDto.getContent());

        if (userDetails == null) {
            throw new MemberException(ErrorCode.UNAUTHORIZED);
        }

        Long memberId = userDetails.getId();
        scheduleService.updatePersonalSchedule(memberId, scheduleId, requestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SCHEDULE_UPDATE_SUCCESS, null));
    }
    
    /* 일정 삭제 */
    @DeleteMapping("/{scheduleId}")
    public ResponseEntity<ApiResponse<?>> deleteSchedule(
            @PathVariable Long scheduleId,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        log.info("일정 삭제 요청 시작. 일정 ID: {}", scheduleId);

        if (userDetails == null) {
            throw new MemberException(ErrorCode.UNAUTHORIZED);
        }

        Long memberId = userDetails.getId();
        scheduleService.deleteSchedule(memberId, scheduleId);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SCHEDULE_DELETE_SUCCESS, null));
    }
} 