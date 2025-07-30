package com.ssafy.YMHN.domain.performance.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PreferredSessionRequestDto {
    private boolean name;
    private boolean date;
    private int page = 0;
    private int size = 0;
}
