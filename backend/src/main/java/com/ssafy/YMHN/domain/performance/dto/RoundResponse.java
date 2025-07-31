package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Getter
@Builder
public class RoundResponse {
    private List<String> actorList;
    private String date;
    private String time;
    private Long preferenceId;

    public static RoundResponse from(com.ssafy.YMHN.domain.performance.entity.Round round, List<String> actorList) {
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy.M.d (E)");
        DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("HH:mm");
        
        return RoundResponse.builder()
                .actorList(actorList)
                .date(round.getOpenStart().format(dateFormatter))
                .time(round.getOpenStart().format(timeFormatter))
                .preferenceId(null) // TODO: 선호도 기능 구현 시 추가
                .build();
    }
} 