package com.ssafy.YMHN.domain.notification.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.notification.dto.DeviceTokenRequestDto;
import com.ssafy.YMHN.domain.notification.service.NotificationService;
import com.ssafy.YMHN.global.common.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/notification")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @PostMapping("/token")
    public ResponseEntity<ApiResponse<?>> registerDeviceToken(
            @Valid @RequestBody DeviceTokenRequestDto requestDto,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {
        Long memberId = userDetails.getMember().getId();
        notificationService.saveDeviceTokenInRedis(memberId, requestDto.getDeviceToken());

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success("디바이스 토큰 등록 성공", null));
    }

    @PostMapping("/test")
    public ResponseEntity<ApiResponse<?>> sendTestNotification(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        Long memberId = userDetails.getMember().getId();
        log.info("테스트 알림 발송 요청 시작. 대상 사용자 ID: {}", memberId);
        String title = "예매했냥";
        String body = "테스트 알림이 성공적으로 전송되었습니다.";

        notificationService.sendNotification(memberId, title, body);

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(null));
    }
}
