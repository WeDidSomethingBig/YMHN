package com.ssafy.YMHN.auth.service;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.auth.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; // 트랜잭션 관리를 위해 임포트

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true) // 서비스 클래스의 기본 트랜잭션을 읽기 전용으로 설정
public class AuthService {

    private final AuthenticationManager authenticationManager; // Spring Security의 인증 관리자 주입
    private final JwtUtil jwtUtil; // JWT 토큰 생성 및 관리를 위한 JwtUtil 주입

    /**
     * 사용자 로그인 처리 및 JWT 토큰 발급
     * @param email 사용자 이메일
     * @param password 사용자 비밀번호
     * @return 생성된 액세스 토큰과 리프레시 토큰을 담은 LoginResult 레코드
     * @throws org.springframework.security.core.AuthenticationException 인증 실패 시 발생
     */
    @Transactional // 로그인 로직은 토큰 생성 등 상태 변경을 포함하므로 @Transactional
    public LoginResult login(String email, String password) {
        // 1. 사용자 이메일과 비밀번호로 UsernamePasswordAuthenticationToken 생성
        UsernamePasswordAuthenticationToken authenticationToken =
                new UsernamePasswordAuthenticationToken(email, password);

        // 2. AuthenticationManager를 사용하여 인증 시도
        //    이 과정에서 CustomUserDetailsService가 호출되어 DB에서 사용자 정보를 로드하고,
        //    PasswordEncoder를 통해 비밀번호가 일치하는지 확인
        //    인증 실패 시 AuthenticationException 계열의 예외가 발생합니다.
        Authentication authentication = authenticationManager.authenticate(authenticationToken);

        // 3. Spring Security Context에 인증 정보 설정 (선택 사항이나, Spring Security 기본 흐름 유지)
        //    이후 요청 처리 과정에서 현재 사용자가 인증되었음을 알립니다.
        SecurityContextHolder.getContext().setAuthentication(authentication);

        // 4. 인증된 사용자 정보(CustomUserDetails)를 가져옴
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

        // 5. JWT Access Token 및 Refresh Token 생성
        String accessToken = jwtUtil.createAccessToken(userDetails.getUsername()); // 이메일로 Access Token 생성
        String refreshToken = jwtUtil.createRefreshToken(); // Refresh Token 생성

        // TODO: (선택 사항) Refresh Token을 DB나 Redis에 저장하여 재발급 로직에 활용할 수 있습니다.
        // 예를 들어: memberRepository.saveRefreshToken(userDetails.getMember().getId(), refreshToken);

        // 6. 로그인 시 사용자 이름 반환
        String name = userDetails.getMember().getName();

        // 6. 생성된 토큰들을 담아 반환
        return new LoginResult(accessToken, refreshToken, name);
    }

    /**
     * 로그인 결과 (액세스 토큰, 리프레시 토큰)를 담는 레코드
     * 이 레코드는 AuthService 내에서만 사용되므로 내부 클래스로 선언합니다.
     */
    public record LoginResult(String accessToken, String refreshToken, String name) {}
}
