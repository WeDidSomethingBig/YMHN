package com.ssafy.YMHN.auth;

import com.ssafy.YMHN.domain.member.entity.Member;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.ArrayList;

/* Spring Security가 Member 엔티티를 이해할 수 있도록 'UserDetails'라는 규격에 맞춰 작성 */
@Getter
@RequiredArgsConstructor
public class CustomUserDetails implements UserDetails {

    private final Member member;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // 사용자 역할(Role)을 반환하는 부분 (지금은 빈 리스트)
        return new ArrayList<>();
    }

    @Override
    public String getPassword() {
        return member.getPassword();
    }

    @Override
    public String getUsername() {
        // 로그인 시 ID로 사용할 값 (우리는 이메일 사용)
        return member.getEmail();
    }
    /* (추가) member id 추출 */
     public Long getId() {
        return member.getId();
     }

    // 아래 4개 메서드는 계정의 상태를 나타냄. (지금은 모두 true로 설정)
    @Override
    public boolean isAccountNonExpired() {
        return true; // 계정 만료 여부 (true: 만료 안 됨)
    }

    @Override
    public boolean isAccountNonLocked() {
        return true; // 계정 잠금 여부 (true: 잠기지 않음)
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true; // 자격 증명 만료 여부 (true: 만료 안 됨)
    }

    @Override
    public boolean isEnabled() {
        return true; // 계정 활성화 여부 (true: 활성화 됨)
    }
}