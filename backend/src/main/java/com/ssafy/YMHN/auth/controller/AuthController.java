package com.ssafy.YMHN.auth.controller;

import com.ssafy.YMHN.auth.dto.LoginRequestDto;
import com.ssafy.YMHN.auth.dto.LoginResponseDto;
import com.ssafy.YMHN.auth.service.AuthService;
import com.ssafy.YMHN.auth.util.JwtUtil;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final JwtUtil jwtUtil; // Refresh Token 만료 시간 조회를 위해 JwtUtil 주입

    /**
     * 사용자 로그인 요청을 처리하고, 인증 성공 시 JWT 토큰 반환
     * @return 로그인 성공/실패에 따른 ApiResponse 응답
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponseDto>> login(
            @Valid @RequestBody LoginRequestDto loginRequestDto,
            HttpServletResponse response
    ) {
        // 1. AuthService를 통해 로그인 및 토큰 생성 로직을 호출
        AuthService.LoginResult loginResult = authService.login(
                loginRequestDto.getEmail(),
                loginRequestDto.getPassword()
        );

        // 2. Access Token을 응답 헤더에 추가
        //    형식: Authorization: Bearer <액세스 토큰>
        response.addHeader(JwtUtil.AUTHORIZATION_HEADER, JwtUtil.BEARER_PREFIX + loginResult.accessToken());

        // 3. Refresh Token을 HTTP-only 쿠키에 추가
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

        // 응답 헤더에 Set-Cookie 헤더를 추가하여 클라이언트에 쿠키를 설정
        response.addHeader(HttpHeaders.SET_COOKIE, refreshTokenCookie.toString());

        // 사용자 이름 반환
        LoginResponseDto responseDto = LoginResponseDto.builder()
                .name(loginResult.name())
                .build();

        // 4. 공통 응답 시스템(ApiResponse)을 사용하여 성공 응답을 반환 (HTTP 200 OK)
        return ResponseEntity
                .status(ErrorCode.LOGIN_SUCCESS.getHttpStatus())
                .body(ApiResponse.success(ErrorCode.LOGIN_SUCCESS,responseDto));
    }
}