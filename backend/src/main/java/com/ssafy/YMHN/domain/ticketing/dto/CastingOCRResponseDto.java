package com.ssafy.YMHN.domain.ticketing.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@ToString
public class CastingOCRResponseDto {
    private Result result;

    @Getter
    @Setter
    @NoArgsConstructor
    @ToString
    public static class Result {
        @JsonProperty("characterName")
        private List<String> characterName;
        @JsonProperty("sessions")
        private List<Session> sessions;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @ToString
    public static class Session {
        @JsonProperty("datetime")
        private LocalDateTime datetime;
        @JsonProperty("actorName")
        private List<String> actorName;
    }
}
