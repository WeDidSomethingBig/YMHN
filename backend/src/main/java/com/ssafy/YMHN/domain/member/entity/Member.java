package com.ssafy.YMHN.domain.member.entity;

import com.ssafy.YMHN.domain.member.dto.MemberRequestDto;
import com.ssafy.YMHN.domain.member.dto.MemberUpdateRequestDto;
import com.ssafy.YMHN.global.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class Member extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String phone;

    public static Member of(MemberRequestDto memberRequestDto) {
        return Member.builder()
                .email(memberRequestDto.getEmail())
                .password(memberRequestDto.getPassword())
                .name(memberRequestDto.getName())
                .phone(memberRequestDto.getNumber())
                .build();
    }

    // 회원 정보 수정 (name, phone만 수정 가능)
    public void updateInfo(MemberUpdateRequestDto memberUpdateRequestDto) {
        if (memberUpdateRequestDto.getName() != null) {
            this.name = memberUpdateRequestDto.getName();
        }
        if (memberUpdateRequestDto.getPhone() != null) {
            this.phone = memberUpdateRequestDto.getPhone();
        }
    }
}