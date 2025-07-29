package com.ssafy.YMHN.auth.util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SecurityException;
import io.jsonwebtoken.SignatureException;
import jakarta.annotation.PostConstruct;
import jakarta.servlet.http.HttpServletRequest;
import lombok.Getter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import javax.crypto.SecretKey;
import java.security.Key;
import java.util.Date;

@Slf4j(topic = "JWT Util")
@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String secretKey;

    @Value("${jwt.access-token-validity-in-milliseconds}")
    private long accessTokenExpiration;

    @Getter
    @Value("${jwt.refresh-token-validity-in-milliseconds}")
    private long refreshTokenExpiration;

    private Key key;  // 서명에 사용될 Secret Key 객체

    // JWT Constants
    public static final String AUTHORIZATION_HEADER = "Authorization";  // Access Token 헤더 이름
    public static final String REFRESH_TOKEN_HEADER = "Refresh-Token"; // Refresh Token 헤더 이름
    public static final String BEARER_PREFIX = "Bearer "; // JWT 접두사
    public static final String AUTHORITIES_KEY = "auth";  // 권한 정보를 담을 클레임 키

    @PostConstruct // 의존성 주입이 완료된 후 실행 (초기화 메서드)
    public void init() {
        // Base64로 인코딩된 Secret Key를 디코딩하여 Key 객체로 변환
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        this.key = Keys.hmacShaKeyFor(keyBytes);
    }

    // Access Token 생성
    public String createAccessToken(String email) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + accessTokenExpiration);

        return Jwts.builder()
                .subject(email) // 사용자 식별자
                .claim(AUTHORITIES_KEY, email) // AUTHORITIES_KEY 클레임에 이메일 저장
                .issuedAt(now) // 토큰 발급 시간
                .expiration(expiryDate)  // 토큰 만료 시간
                .signWith(key) // 서명 (Key 객체만 전달, 알고리즘은 Key에 내장)
                .compact(); // JWT 생성 및 문자열로 변환
    }

    // Refresh Token 생성
    public String createRefreshToken() {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + refreshTokenExpiration);

        return Jwts.builder()
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(key)
                .compact();
    }

    // JWT 토큰 유효성 검증 (모든 종류의 유효성 검사)
    public boolean validateToken(String token) {
        try {
            // Jwts.parser()로 파서 빌더를 얻고, verifyWith(key)로 서명 검증 키 설정
            // parseSignedClaims(token)으로 토큰을 파싱하고 유효성 검증까지 수행
            Jwts.parser()
                    .verifyWith((SecretKey) key)
                    .build()
                    .parseSignedClaims(token);
            return true;
        } catch (SecurityException | MalformedJwtException e) {
            log.error("Invalid JWT token: 유효하지 않은 JWT 토큰 입니다.");
        } catch (ExpiredJwtException e) {
            log.error("Expired JWT token: 만료된 JWT 토큰 입니다.");
        } catch (UnsupportedJwtException e) {
            log.error("Unsupported JWT token: 지원되지 않는 JWT 토큰 입니다.");
        } catch (IllegalArgumentException e) {
            log.error("JWT claims is empty: 잘못된 JWT 토큰 입니다.");
        }
        return false;
    }

    // JWT 토큰에서 사용자 정보(Claims) 추출
    // 이 메서드는 유효성 검증을 거친 후 호출되어야 안전
    private Claims getClaims(String token) {
        // 유효성 검증이 완료된 토큰에서 클레임 추출 (필터에서 먼저 유효성 검증을 거치는 것이 일반적)
        return Jwts.parser()
                .verifyWith((SecretKey) key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    /**
     * JWT 토큰에서 Subject (사용자 이메일) 추출
     * LoginController 외의 다른 곳에서 토큰에서 이메일 정보만 필요할 때 사용 가능
     * @param token 검증된 JWT 토큰
     * @return 토큰의 Subject (사용자 이메일)
     */
    public String getSubject(String token) {
        // validateToken 호출 후 사용 권장
        return getClaims(token).getSubject();
    }

    /**
     * JWT 토큰 만료 여부 확인
     * @param token 검증된 JWT 토큰
     * @return 토큰이 만료되었으면 true, 아니면 false
     */
    public boolean isExpired(String token) {
        // validateToken 호출 후 사용 권장
        return getClaims(token).getExpiration().before(new Date());
    }

    // Request Header에서 JWT 토큰 추출 (Bearer 접두사 제거)
    public String resolveToken(HttpServletRequest request) {
        String bearerToken = request.getHeader(AUTHORIZATION_HEADER);
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith(BEARER_PREFIX)) {
            return bearerToken.substring(BEARER_PREFIX.length());
        }
        return null;
    }

    // Refresh Token 만료 시간 getter (밀리초 단위 반환)
    public long getRefreshTokenExpiration() {
        return refreshTokenExpiration;
    }
}