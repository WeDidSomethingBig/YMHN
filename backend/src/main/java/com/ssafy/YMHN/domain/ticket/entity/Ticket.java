package com.ssafy.YMHN.domain.ticket.entity;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.ticket.dto.TicketOCRResponseDto;
import com.ssafy.YMHN.global.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class Ticket extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String seat;

    @Column(nullable = false)
    private String code;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String phoneTail;

    @Column(nullable = false)
    private TicketType ticketType;

    private String discountType;
    private String note;
    @Column(columnDefinition = "TEXT")
    private String img;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_id", nullable = false)
    private Member member;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    private Session session;

    public static Ticket of(TicketOCRResponseDto responseDto, String presignedUrl, Member member, Session session) {
        return Ticket.builder()
                .seat(responseDto.getSeat())
                .code(responseDto.getCode())
                .name(responseDto.getName())
                .phoneTail(responseDto.getPhoneTail())
                .ticketType(TicketType.PURCHASE)
                .discountType(responseDto.getDiscountType())
                .note("")
                .img(presignedUrl)
                .member(member)
                .session(session)
                .build();
    }
}
