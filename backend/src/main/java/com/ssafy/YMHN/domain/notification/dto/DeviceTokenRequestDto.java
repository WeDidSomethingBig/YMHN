package com.ssafy.YMHN.domain.notification.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DeviceTokenRequestDto {
    @NotBlank(message = "디바이스 토큰은 필수입니다.")
    private String deviceToken;
}
