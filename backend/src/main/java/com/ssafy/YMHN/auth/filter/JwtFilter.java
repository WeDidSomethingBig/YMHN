package com.ssafy.YMHN.auth.filter; // 현재 사용하시는 패키지 경로

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.YMHN.auth.service.CustomUserDetailsService; // 패키지 경로 확인 (auth.service)
import com.ssafy.YMHN.auth.util.JwtUtil; // 패키지 경로 확인 (auth.util)
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import jakarta.annotation.Nonnull;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component; // Component 어노테이션 유지 (필터 빈 등록 방식에 따라)
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.util.StringUtils; // StringUtils 임포트

import java.io.IOException;

@Slf4j(topic = "JWT 인증 필터")
@Component // @Component 어노테이션이 있다면 SecurityConfig에서 @Bean으로 직접 등록할 필요 없을 수도 있습니다.
@RequiredArgsConstructor
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final ObjectMapper objectMapper; // ObjectMapper 주입
    private final CustomUserDetailsService customUserDetailsService;

    @Override
    protected void doFilterInternal(@Nonnull HttpServletRequest request, @Nonnull HttpServletResponse response, @Nonnull FilterChain filterChain) throws ServletException, IOException {

        // 1. HTTP 요청 헤더에서 JWT 토큰 추출 (JwtUtil의 resolveToken 사용)
        String token = jwtUtil.resolveToken(request);

        // 2. 토큰이 존재하고 유효한 경우에만 인증 처리
        if (StringUtils.hasText(token)) {
            // 3. 토큰 유효성 검증 (만료, 서명, 형식 등 모든 유효성 검사)
            if (!jwtUtil.validateToken(token)) {
                log.error("Invalid JWT Token: 유효하지 않거나 만료된 JWT 토큰입니다.");
                // 2-1. 공통 응답 시스템을 사용하여 에러 응답 구성
                ErrorCode errorCode = ErrorCode.UNAUTHORIZED; // 401 Unauthorized
                ApiResponse<Object> errorResponse = ApiResponse.error(errorCode);

                // 2-2. HttpServletResponse에 직접 응답 작성
                response.setStatus(errorCode.getHttpStatus().value()); // HTTP 상태 코드 설정 (401)
                response.setContentType(MediaType.APPLICATION_JSON_VALUE); // Content-Type을 JSON으로 설정
                response.setCharacterEncoding("UTF-8"); // 응답 인코딩 설정

                // 2-3. ApiResponse 객체를 JSON 문자열로 변환하여 응답 바디에 쓰기
                response.getWriter().write(objectMapper.writeValueAsString(errorResponse));
                return;
            }

            // 4. 토큰에서 사용자 이메일(Subject) 추출
            String username = jwtUtil.getSubject(token); // getUserName 대신 getSubject 사용

            // 5. DB에서 사용자 정보를 가져옴
            // (loadUserByUsername 내부에서 UsernameNotFoundException 처리)
            UserDetails userDetails = customUserDetailsService.loadUserByUsername(username);

            // 6. 사용자 정보를 바탕으로 인증(Authentication) 객체 생성
            UsernamePasswordAuthenticationToken authenticationToken =
                    new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

            // 7. 요청(Request)에 대한 상세 정보 저장
            authenticationToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

            // 8. Spring Security의 SecurityContext에 인증 정보 저장
            SecurityContextHolder.getContext().setAuthentication(authenticationToken);
        }

        // 9. 다음 필터로 요청과 응답 전달
        filterChain.doFilter(request, response);
    }
}