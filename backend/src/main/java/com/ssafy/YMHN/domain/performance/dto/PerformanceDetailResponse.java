package com.ssafy.YMHN.domain.performance.dto;

import com.ssafy.YMHN.domain.performance.entity.Performance;
import lombok.Builder;
import lombok.Getter;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Getter
@Builder
public class PerformanceDetailResponse {
    private Long id;
    private String name;
    private String state;
    private String startDateTime;
    private String endDateTime;
    private String runTime;
    private String genre;
    private String poster;
    private Long preferenceId;
    private String[] infoImg;

    public static PerformanceDetailResponse from(Performance performance, String presignedPoster, List<String> presignedUrls) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy.MM.dd (E)");

        return PerformanceDetailResponse.builder()
                .id(performance.getId())
                .name(performance.getName())
                .state(performance.getState().getLabel())
                .startDateTime(performance.getStartDatetime().format(formatter))
                .endDateTime(performance.getEndDatetime().format(formatter))
                .runTime(performance.getRuntime())
                .genre(performance.getGenre())
                .poster(presignedPoster)
                .preferenceId(null) // TODO: 선호도 기능 구현 시 추가
                .infoImg(presignedUrls != null ?
                        presignedUrls.toArray(new String[0]) : new String[0])
                .build();
    }
} 