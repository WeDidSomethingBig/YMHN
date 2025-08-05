package com.ssafy.YMHN.domain.ticketing.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PlatformDto {
    private Long platformId;
    private String name;
    private String link;
} 