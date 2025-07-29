package com.ssafy.YMHN.domain.performance.service;

import com.ssafy.YMHN.domain.performance.dto.PerformanceListResponse;
import com.ssafy.YMHN.domain.performance.dto.PerformanceResponse;
import com.ssafy.YMHN.domain.performance.dto.PerformanceSearchRequest;
import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.performance.entity.PerformanceState;
import com.ssafy.YMHN.domain.performance.repository.PerformanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PerformanceService {
    
    private final PerformanceRepository performanceRepository;
    
    public PerformanceListResponse searchPerformances(PerformanceSearchRequest request) {
        if ("name".equals(request.getType())) {
            return searchPerformancesByName(request);
        } else {
            return searchPerformancesByPage(request);
        }
    }
    
    private PerformanceListResponse searchPerformancesByPage(PerformanceSearchRequest request) {
        // 장르 필터링
        String genre = null;
        if (request.getGenre() != null && !"all".equals(request.getGenre())) {
            genre = request.getGenre();
        }
        
        // 상태 필터링
        List<PerformanceState> states = getActiveStates();
        if ("inactive".equals(request.getState())) {
            states = getInactiveStates();
        } else if ("active".equals(request.getState())) {
            states = getActiveStates();
        }
        
        PageRequest pageRequest = PageRequest.of(request.getPage(), request.getSize());
        
        // 정렬 조건에 따른 PageRequest 생성
        if ("rank".equals(request.getOrder())) {
            pageRequest = PageRequest.of(request.getPage(), request.getSize(), 
                    org.springframework.data.domain.Sort.by("performanceRank").ascending());
        } else if ("latest".equals(request.getOrder())) {
            pageRequest = PageRequest.of(request.getPage(), request.getSize(), 
                    org.springframework.data.domain.Sort.by("startDatetime").descending());
        } else {
            pageRequest = PageRequest.of(request.getPage(), request.getSize(), 
                    org.springframework.data.domain.Sort.by("startDatetime").ascending());
        }
        
        Page<Performance> performancePage = performanceRepository.findPerformancesByConditions(
                genre, states, pageRequest);
        
        List<PerformanceResponse> performanceResponses = performancePage.getContent()
                .stream()
                .map(PerformanceResponse::from)
                .collect(Collectors.toList());
        
        int nextPage = performancePage.hasNext() ? request.getPage() + 1 : -1;
        
        return PerformanceListResponse.builder()
                .nextPage(nextPage)
                .size(performanceResponses.size())
                .performanceList(performanceResponses)
                .build();
    }
    
    private PerformanceListResponse searchPerformancesByName(PerformanceSearchRequest request) {
        List<PerformanceState> states = getActiveStates();
        if ("inactive".equals(request.getState())) {
            states = getInactiveStates();
        } else if ("active".equals(request.getState())) {
            states = getActiveStates();
        }
        
        List<Performance> performances = performanceRepository.findPerformancesByName(
                request.getName(), states);
        
        List<PerformanceResponse> performanceResponses = performances.stream()
                .map(PerformanceResponse::from)
                .collect(Collectors.toList());
        
        return PerformanceListResponse.builder()
                .nextPage(-1) // 이름 검색은 페이지네이션 없음
                .size(performanceResponses.size())
                .performanceList(performanceResponses)
                .build();
    }
    
    private List<PerformanceState> getActiveStates() {
        return Arrays.asList(
                PerformanceState.ONGOING,
                PerformanceState.UPCOMING,
                PerformanceState.OPEN_RUN,
                PerformanceState.LIMITED_RUN,
                PerformanceState.CLOSING_SOON
        );
    }
    
    private List<PerformanceState> getInactiveStates() {
        return Arrays.asList(PerformanceState.ENDED);
    }
} 