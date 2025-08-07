package com.ssafy.YMHN.domain.performance.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.dto.*;
import com.ssafy.YMHN.domain.performance.service.PerformanceService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.PerformanceException;
import com.ssafy.YMHN.domain.performance.dto.SessionListResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/performance")
@RequiredArgsConstructor
public class PerformanceController {
    
    private final PerformanceService performanceService;
    
    @GetMapping
    public ApiResponse<PerformanceListResponse> searchPerformances(
            @RequestParam(required = false) String order,
            @RequestParam(defaultValue = "0") Integer page,
            @RequestParam(defaultValue = "10") Integer size,
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String state) {
        
        PerformanceSearchRequest request = PerformanceSearchRequest.builder()
                .order(order)
                .page(page)
                .size(size)
                .genre(genre)
                .type(type)
                .name(name)
                .state(state)
                .build();
        
        PerformanceListResponse response = performanceService.searchPerformances(request);
        return ApiResponse.success(response);
    }
    
    @GetMapping("/{performanceId}")
    public ResponseEntity<ApiResponse<SessionListResponse>> getPerformanceSessions(
            @PathVariable Long performanceId,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String character,
            @RequestParam(required = false) String actor,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        Long memberId = (userDetails != null) ? userDetails.getId() : null;
        SessionListResponse response = performanceService.getPerformanceSessions(performanceId, memberId, type, character, actor);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, response));
    }
    
    @GetMapping("/recommendation")
    public ApiResponse<PerformanceRecommendationResponse> getRecommendedPerformances() {
        PerformanceRecommendationResponse response = performanceService.getRecommendedPerformances();
        return ApiResponse.success("추천 공연 조회 성공", response);
    }

    /* 선호 공연 조회*/
    @GetMapping("/preference")
    public ResponseEntity<ApiResponse<PerformancePreferenceResponseDto>> getPreferencePerformance(
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        if(userDetails == null) {
            throw new PerformanceException(ErrorCode.PERFORMANCE_UNAUTHORIZED);
        }

        Long memberId = userDetails.getId();
        PerformancePreferenceResponseDto response = performanceService.getPreferencePerformance(memberId);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, response));
    }

    /* 선호 공연 등록 */
    @PostMapping("/preference")
    public ResponseEntity<ApiResponse<?>> insertPreferencePerformance(
        @RequestBody PerformanceIdRequestDto requestDto,
        @AuthenticationPrincipal CustomUserDetails userDetails) {

        if(userDetails == null) {
            throw new PerformanceException(ErrorCode.PERFORMANCE_UNAUTHORIZED);
        }

        Member member = userDetails.getMember();
        performanceService.insertPreferencePerformance(member, requestDto.getPerformanceId());

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.LIKE_REGISTERED, null));
    }

    /* 선호 공연 삭제 */
    @DeleteMapping("/preference")
    public ResponseEntity<ApiResponse<?>> deletePreferencePerformance(
            @RequestBody PerformanceIdRequestDto requestDto,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        if(userDetails == null) {
            throw new PerformanceException(ErrorCode.PERFORMANCE_UNAUTHORIZED);
        }

        Member member = userDetails.getMember();
        performanceService.deletePreferencePerformance(member, requestDto.getPerformanceId());

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.LIKE_DELETED, null));
    }
} 