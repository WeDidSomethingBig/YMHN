package com.ssafy.YMHN.domain.performance.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class PreferredSessionRequestDto {
    private String sort;
    private int page = 0;
    private int size = 5;
}
