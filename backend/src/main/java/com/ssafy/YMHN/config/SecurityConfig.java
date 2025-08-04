package com.ssafy.YMHN.config; // 프로젝트의 실제 패키지 경로에 맞게 확인해주세요.

import com.ssafy.YMHN.auth.filter.JwtFilter; // 사용자님의 JwtFilter 경로로 임포트
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter; // 필터 추가 위치 지정을 위해 임포트

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor // final 필드들을 주입받는 생성자 자동 생성
public class SecurityConfig {
    private final JwtFilter jwtFilter; // @Component 어노테이션이 있는 JwtFilter를 직접 주입받음

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // CSRF 보호 비활성화 (JWT 사용 시 세션 미사용)
                // 세션을 사용하지 않음 (STATELESS) - JWT 기반 인증의 핵심
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authorizeHttpRequests(authorize -> authorize
                        // 로그인 엔드포인트는 인증 없이 접근 허용
                        .requestMatchers(HttpMethod.POST, "/members/me").permitAll()
                        // 이메일 중복 검사는 GET 요청만 인증 없이 접근 허용
                        .requestMatchers(HttpMethod.GET, "/members/duplication").permitAll()
                        .requestMatchers("/health", "/auth/login", "/performance/**", "/ticketing/**").permitAll()
                        // (선택) 회원가입 엔드포인트도 인증 없이 접근 허용 (만약 나중에 구현한다면)
                        // .requestMatchers("/api/auth/register").permitAll()
                        // 나머지 모든 요청은 인증 필요
                        .anyRequest().authenticated()
                )
                // 커스텀 필터 등록: JwtFilter를 UsernamePasswordAuthenticationFilter 이전에 추가
                // 클라이언트에서 보낸 JWT 토큰을 먼저 검증하고 인증 처리
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}