package com.ssafy.YMHN.domain.performance.dto;

import com.ssafy.YMHN.domain.performance.entity.Session;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Builder
@Getter
public class SessionResponseDto {
    private Long sessionId;
    private String poster;
    private String name;
    private String actorList;
    private String datetime;

    public static SessionResponseDto of(Session session) {
        LocalDateTime sessionDateTime = session.getDatetime();
        
        // 한국어 날짜 형식으로 포맷팅
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy년 M월 d일 (E) HH:mm", Locale.KOREAN);
        String formattedDateTime = sessionDateTime.format(formatter);
        
        return SessionResponseDto.builder()
                .sessionId(session.getId())
                .poster(session.getPerformance().getPoster())
                .name(session.getPerformance().getName())
                .actorList(session.getPerformance().getCast())
                .datetime(formattedDateTime)
                .build();
    }
}
