package com.ssafy.YMHN.domain.ticketing.service;

import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.performance.entity.Round;
import com.ssafy.YMHN.domain.ticketing.dto.PerformanceRoundDto;
import com.ssafy.YMHN.domain.ticketing.dto.TicketingSearchResponseDto;
import com.ssafy.YMHN.domain.ticketing.repository.TicketingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TicketingService {
    
    private final TicketingRepository ticketingRepository;
    
    public TicketingSearchResponseDto findByDate(int year, int month, int day) {
        LocalDate searchDate = LocalDate.of(year, month, day);
        LocalDateTime searchDateTime = searchDate.atStartOfDay();
        
        List<Round> rounds = ticketingRepository.findByTicketingDate(searchDateTime);
        
        List<PerformanceRoundDto> performanceList = rounds.stream()
                .map(this::convertToPerformanceRoundDto)
                .collect(Collectors.toList());
        
        return TicketingSearchResponseDto.builder()
                .performanceList(performanceList)
                .build();
    }
    
    public TicketingSearchResponseDto findByName(String name) {
        List<Round> rounds = ticketingRepository.findByPerformanceNameContaining(name);
        
        List<PerformanceRoundDto> performanceList = rounds.stream()
                .map(this::convertToPerformanceRoundDto)
                .collect(Collectors.toList());
        
        return TicketingSearchResponseDto.builder()
                .performanceList(performanceList)
                .build();
    }
    
    private PerformanceRoundDto convertToPerformanceRoundDto(Round round) {
        Performance performance = round.getPerformance();
        
        return PerformanceRoundDto.builder()
                .roundId(round.getId())
                .ticketingDatetime(round.getTicketingDatetime())
                .roundNum(round.getRoundNum())
                .performanceId(performance.getId())
                .name(performance.getName())
                .kopisId(performance.getKopisId())
                .poster(performance.getPoster())
                .place(performance.getPlace())
                .startDatetime(performance.getStartDatetime())
                .endDatetime(performance.getEndDatetime())
                .build();
    }
} 