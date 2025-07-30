package com.ssafy.YMHN.domain.performance.controller;

import com.ssafy.YMHN.domain.performance.dto.PerformanceListResponse;
import com.ssafy.YMHN.domain.performance.dto.PerformanceSearchRequest;
import com.ssafy.YMHN.domain.performance.dto.PerformanceDetailRequest;
import com.ssafy.YMHN.domain.performance.dto.PerformanceDetailListResponse;
import com.ssafy.YMHN.domain.performance.dto.PerformanceRecommendationResponse;
import com.ssafy.YMHN.domain.performance.service.PerformanceService;
import com.ssafy.YMHN.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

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
    public ApiResponse<PerformanceDetailListResponse> getPerformanceDetail(
            @PathVariable Long performanceId,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) List<String> actor,
            @RequestParam(required = false) List<String> character) {
        
        PerformanceDetailRequest request = PerformanceDetailRequest.builder()
                .type(type)
                .actor(actor)
                .character(character)
                .build();
        
        PerformanceDetailListResponse response = performanceService.getPerformanceDetail(performanceId, request);
        return ApiResponse.success("조회 성공", response);
    }
    
    @GetMapping("/recommendation")
    public ApiResponse<PerformanceRecommendationResponse> getRecommendedPerformances() {
        PerformanceRecommendationResponse response = performanceService.getRecommendedPerformances();
        return ApiResponse.success("추천 공연 조회 성공", response);
    }
} 