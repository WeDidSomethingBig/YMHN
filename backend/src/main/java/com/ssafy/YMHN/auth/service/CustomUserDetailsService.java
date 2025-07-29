package com.ssafy.YMHN.auth.service;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.member.repository.MemberRepository;
import com.ssafy.YMHN.auth.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

/* DB에서 이메일로 회원을 조회 */
@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final MemberRepository memberRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // username == 이메일을 의미.
        Member member = memberRepository.findByEmail(username)
                .orElseThrow(() -> new UsernameNotFoundException("해당 이메일을 가진 사용자를 찾을 수 없습니다: " + username));

        // 조회된 회원 정보를 CustomUserDetails 객체로 감싸서 반환
        return new CustomUserDetails(member);
    }
}
