package com.ssafy.YMHN.auth.controller;

import com.ssafy.YMHN.auth.dto.LoginRequestDto;
import com.ssafy.YMHN.auth.service.AuthService;
import com.ssafy.YMHN.auth.util.JwtUtil;
import com.ssafy.YMHN.global.common.ApiResponse;
import jakarta.servlet.http.HttpServletResponse; // HTTP 응답 조작을 위해 임포트
import jakarta.validation.Valid; // 요청 데이터 유효성 검사를 위해 임포트
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders; // HTTP 헤더 설정을 위해 임포트
import org.springframework.http.HttpStatus; // HTTP 상태 코드를 위해 임포트
import org.springframework.http.ResponseCookie; // HTTP 쿠키 생성을 위해 임포트
import org.springframework.http.ResponseEntity; // HTTP 응답 객체를 위해 임포트
import org.springframework.security.core.AuthenticationException; // 인증 실패 예외 처리를 위해 임포트
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService; // AuthService 주입
    private final JwtUtil jwtUtil; // Refresh Token 만료 시간 조회를 위해 JwtUtil 주입

    /**
     * 사용자 로그인 요청을 처리하고, 인증 성공 시 JWT 토큰을 반환합니다.
     * Access Token은 응답 헤더에, Refresh Token은 HTTP-only 쿠키에 설정됩니다.
     * @param loginRequestDto 로그인 요청 데이터 (이메일, 비밀번호)
     * @param response HTTP 응답 객체
     * @return 로그인 성공/실패에 따른 ApiResponse 응답
     */
    @PostMapping("/login") // "/api/auth/login" 경로로 POST 요청이 오면 이 메서드가 처리합니다.
    public ResponseEntity<ApiResponse<Void>> login(
            @Valid @RequestBody LoginRequestDto loginRequestDto, // 요청 바디를 LoginRequestDto 객체로 매핑하며 유효성 검사 수행
            HttpServletResponse response // 토큰을 헤더/쿠키에 담기 위해 HttpServletResponse를 받습니다.
    ) {
        try {
            // 1. AuthService를 통해 로그인 및 토큰 생성 로직을 호출합니다.
            //    이 시점에서 사용자 인증이 완료되고 JWT 토큰이 생성됩니다.
            AuthService.LoginResult loginResult = authService.login(
                    loginRequestDto.getEmail(),
                    loginRequestDto.getPassword()
            );

            // 2. Access Token을 응답 헤더에 추가합니다.
            //    형식: Authorization: Bearer <액세스 토큰>
            response.addHeader(JwtUtil.AUTHORIZATION_HEADER, JwtUtil.BEARER_PREFIX + loginResult.accessToken());
//            response.addHeader(HttpHeaders.AUTHORIZATION, JwtUtil.BEARER_PREFIX + loginResult.accessToken());

            // 3. Refresh Token을 HTTP-only 쿠키에 추가합니다.
            //    HTTP-only: JavaScript에서 쿠키 접근 불가 (XSS 공격 방어)
            //    Secure: HTTPS 통신에서만 전송 (운영 환경 필수)
            //    Path: 쿠키 유효 경로 (루트 경로로 설정하여 모든 경로에서 유효)
            //    SameSite: CSRF 공격 방어 (Lax, Strict, None)
            //    MaxAge: 쿠키 만료 시간 (초 단위)
            ResponseCookie refreshTokenCookie = ResponseCookie.from(JwtUtil.REFRESH_TOKEN_HEADER, loginResult.refreshToken())
                    .httpOnly(true)
                    .secure(true) // TODO: 개발 환경에서는 false로 설정하고, 운영 환경에서는 true로 설정
                    .path("/")
                    .sameSite("Lax") // "Strict"는 더 강력하나, 일부 cross-site 요청에 제약이 있을 수 있음
                    .maxAge(jwtUtil.getRefreshTokenExpiration() / 1000) // 밀리초를 초로 변환
                    .build();

            // 응답 헤더에 Set-Cookie 헤더를 추가하여 클라이언트에 쿠키를 설정하도록 지시합니다.
            response.addHeader(HttpHeaders.SET_COOKIE, refreshTokenCookie.toString());

            // 4. 공통 응답 시스템(ApiResponse)을 사용하여 성공 응답을 반환 (HTTP 200 OK)
            return ResponseEntity
                    .status(HttpStatus.OK)
                    .body(ApiResponse.success(null)); // 데이터는 없고 성공만 알립니다.

        } catch (AuthenticationException e) {
            // 5. 인증 실패 시 (예: 비밀번호 불일치, 사용자 없음)
            //    공통 응답 시스템(ApiResponse)을 사용하여 실패 응답을 반환. (HTTP 403 Forbidden)
            log.error("로그인 실패: {}", e.getMessage()); // 실패 로그 기록
            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN) // 로그인 실패는 403 Forbidden으로 응답
                    .body(ApiResponse.error("LOGIN_FAILED", "로그인 정보가 일치하지 않습니다.")); // 예시 에러 코드와 메시지
        }
    }
}