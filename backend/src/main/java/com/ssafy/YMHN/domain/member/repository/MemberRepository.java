package com.ssafy.YMHN.domain.member.repository;

import com.ssafy.YMHN.domain.member.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {
    Optional<Member> findByEmail(String email);

    // 이메일 중복 검사 체크
    boolean existsByEmail(String email);
}
