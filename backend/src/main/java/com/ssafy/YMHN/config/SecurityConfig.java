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
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter; // 필터 추가 위치 지정을 위해 임포트
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.Collections;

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
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(AbstractHttpConfigurer::disable) // CSRF 보호 비활성화 (JWT 사용 시 세션 미사용)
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

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList(
            "http://localhost:5173",
            "https://stirring-nougat-52d234.netlify.app",
            "https://ymhn.site",
            "https://www.ymhn.site"
        ));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")); // 허용할 HTTP 메서드
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "X-Requested-With")); // 허용할 헤더
        configuration.setAllowCredentials(true); // 자격 증명 허용 (쿠키 등)
        configuration.setExposedHeaders(Arrays.asList("Authorization"));
        configuration.setMaxAge(3600L); // Preflight 요청 결과를 캐시하는 시간 (초)

        // Content-Disposition 추가
        configuration.setExposedHeaders(Arrays.asList("Authorization", "Content-Disposition"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // 모든 URL에 위의 CORS 설정 적용

        return source;
    }
}