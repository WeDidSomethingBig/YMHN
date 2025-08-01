package com.ssafy.YMHN.domain.performance.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class WishlistRequestDto {
    @JsonProperty("session_id")
    private Long sessionId;
} 