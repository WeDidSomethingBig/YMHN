package com.ssafy.YMHN.domain.performance.dto;

import com.ssafy.YMHN.domain.performance.entity.Performance;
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

    public static PerformanceResponse from(Performance performance, String posterUrl) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy.MM.dd (E)");

        return PerformanceResponse.builder()
                .id(performance.getId())
                .name(performance.getName())
                .poster(posterUrl)
                .place(performance.getPlace())
                .startDateTime(performance.getStartDatetime().format(formatter))
                .endDateTime(performance.getEndDatetime().format(formatter))
                .genre(performance.getGenre())
                .build();
    }
} 