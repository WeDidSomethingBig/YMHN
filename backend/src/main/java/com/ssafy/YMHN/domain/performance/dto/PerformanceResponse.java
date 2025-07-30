package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.format.DateTimeFormatter;

@Getter
@Builder
public class PerformanceResponse {
    private Long id;
    private String name;
    private String poster;
    private String place;
    private String startDateTime;
    private String endDateTime;
    private String genre;

    public static PerformanceResponse from(com.ssafy.YMHN.domain.performance.entity.Performance performance) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy.MM.dd (E)");
        
        return PerformanceResponse.builder()
                .id(performance.getId())
                .name(performance.getName())
                .poster(performance.getPoster())
                .place(performance.getPlace())
                .startDateTime(performance.getStartDatetime().format(formatter))
                .endDateTime(performance.getEndDatetime().format(formatter))
                .genre(performance.getGenre())
                .build();
    }
} 