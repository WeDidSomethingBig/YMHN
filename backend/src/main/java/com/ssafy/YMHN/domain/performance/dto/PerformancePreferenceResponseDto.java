package com.ssafy.YMHN.domain.performance.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class PerformancePreferenceResponseDto {
    private List<PerformanceResponse> preferenceList;
}
