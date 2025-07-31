package com.ssafy.YMHN.domain.performance.dto;

import com.ssafy.YMHN.domain.performance.entity.Session;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Builder
@Getter
public class SessionResponseDto {
    private Long sessionId;
    private String poster;
    private String name;
    private String actorList;
    private LocalDateTime datetime;

    public static SessionResponseDto of(Session session) {
        return SessionResponseDto.builder()
                .sessionId(session.getId())
                .poster(session.getPerformance().getPoster())
                .name(session.getPerformance().getName())
                .actorList(session.getPerformance().getCast())
                .datetime(session.getDatetime())
                .build();
    }
}
