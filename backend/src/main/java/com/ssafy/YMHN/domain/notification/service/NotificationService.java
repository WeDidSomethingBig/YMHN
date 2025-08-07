package com.ssafy.YMHN.domain.notification.service;

import com.google.firebase.messaging.FirebaseMessaging;
import com.google.firebase.messaging.FirebaseMessagingException;
import com.google.firebase.messaging.Message;
import com.google.firebase.messaging.Notification;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationService {

    private final RedisTemplate<String, String> redisTemplate;
    private static final String FCM_TOKEN_KEY_PREFIX = "fcm:memberId:";

    /**
     * Redis에 memberId와 디바이스 토큰을 매핑하여 저장
     *
     * @param memberId 사용자의 ID
     * @param deviceToken 클라이언트가 전달한 디바이스 토큰
     */
    public void saveDeviceTokenInRedis(Long memberId, String deviceToken) {
        String redisKey = FCM_TOKEN_KEY_PREFIX + memberId;
        redisTemplate.opsForValue().set(redisKey, deviceToken);
        log.info("Redis에 디바이스 토큰 저장 완료. Key: {}, Token: {}", redisKey, deviceToken);
    }

    /**
     * Redis에서 memberId를 통해 디바이스 토큰을 조회
     *
     * @param memberId 사용자의 ID
     * @return 디바이스 토큰
     */
    public String getDeviceTokenFromRedis(Long memberId) {
        String redisKey = FCM_TOKEN_KEY_PREFIX + memberId;
        return redisTemplate.opsForValue().get(redisKey);
    }

    // 알림 발송 메서드
    public void sendNotification(Long memberId, String title, String body) {
        String deviceToken = getDeviceTokenFromRedis(memberId);

        if (deviceToken == null || deviceToken.isEmpty()) {
            log.error("사용자 ID {} 에 대한 디바이스 토큰을 찾을 수 없습니다.", memberId);
            throw new BaseException(ErrorCode.UNAUTHORIZED, "디바이스 토큰이 없습니다.");
        }

        Notification notification = Notification.builder()
                .setTitle(title)
                .setBody(body)
                .build();

        Message message = Message.builder()
                .setNotification(notification)
                .setToken(deviceToken)
                .build();

        try {
            log.info("Sending message to token: {}", deviceToken);
            FirebaseMessaging.getInstance().send(message);
            log.info("Successfully sent message: {}", message);
        } catch (FirebaseMessagingException e) {
            log.error("FCM 알림 전송 실패: {}", e.getMessage());
            throw new BaseException(ErrorCode.INTERNAL_SERVER_ERROR, "FCM 알림 전송 실패");
        }
    }
}