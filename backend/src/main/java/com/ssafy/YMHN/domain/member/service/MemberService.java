package com.ssafy.YMHN.domain.member.service;

import com.ssafy.YMHN.domain.member.dto.EmailDuplicationResponseDto;
import com.ssafy.YMHN.domain.member.dto.MemberRequestDto;
import com.ssafy.YMHN.domain.member.dto.MemberResponseDto;
import com.ssafy.YMHN.domain.member.dto.MemberUpdateRequestDto;
import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.member.repository.MemberRepository;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.MemberException;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MemberService {
    private final PasswordEncoder passwordEncoder;
    private final MemberRepository memberRepository;

    @Transactional
    public void createMember(MemberRequestDto memberRequestDto) {
        memberRepository.findByEmail(memberRequestDto.getEmail())
                .ifPresent(member -> {
                    throw new MemberException(ErrorCode.DUPLICATE_EMAIL);
                });

        if (!isValid(memberRequestDto.getPassword())) {
            throw new MemberException(ErrorCode.INVALID_INPUT);
        }

        memberRequestDto.encodePassword(passwordEncoder.encode(memberRequestDto.getPassword()));

        memberRepository.save(Member.of(memberRequestDto));
    }

    // 8글자 이상인지만 확인합니다.
    private boolean isValid(@NonNull String password) {
        return password.matches("^.{8,}$");
    }

    // 이메일 중복 검사
    public EmailDuplicationResponseDto isDuplication(String email) {
        if(memberRepository.existsByEmail(email)) {
            throw new MemberException(ErrorCode.DUPLICATE_EMAIL);
        }
        return new EmailDuplicationResponseDto(false);
    }

    // 내 정보 조회
    @Transactional(readOnly = true)
    public MemberResponseDto getMemberInfo(Long memberId) {
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new MemberException(ErrorCode.INVALID_INPUT));
        return MemberResponseDto.from(member);
    }

    // 내 정보 수정 (name, phone만 수정 가능)
    @Transactional
    public void updateMemberInfo(Long memberId, MemberUpdateRequestDto memberUpdateRequestDto) {
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new MemberException(ErrorCode.INVALID_INPUT));
        member.updateInfo(memberUpdateRequestDto);
    }
}
