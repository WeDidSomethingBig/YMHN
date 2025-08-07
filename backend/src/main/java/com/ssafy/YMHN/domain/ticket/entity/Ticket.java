package com.ssafy.YMHN.domain.ticket.entity;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import com.ssafy.YMHN.domain.ticket.dto.TicketOCRResponseDto;
import com.ssafy.YMHN.domain.ticket.dto.TicketRequestDto;
import com.ssafy.YMHN.domain.ticket.dto.UpdateTicketRequestDto;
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

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "schedule_id")
    private Schedule schedule;

    public static Ticket of(TicketOCRResponseDto responseDto, String presignedUrl, Member member, Session session) {
        TicketType ticketType = TicketType.ACCEPT;
        String phoneTail = "";

        String bookerName = responseDto.getName();
        if (bookerName.equals(member.getName())) {
            ticketType = TicketType.PURCHASE;
            String phone = member.getPhone();
            phoneTail = phone.substring(phone.length() - 4);
        }

        return Ticket.builder()
                .seat(responseDto.getSeat())
                .code(responseDto.getCode())
                .name(responseDto.getName())
                .phoneTail(phoneTail)
                .ticketType(ticketType)
                .discountType(responseDto.getDiscountType())
                .note("")
                .img(presignedUrl)
                .member(member)
                .session(session)
                .build();
    }

    public void update(UpdateTicketRequestDto requestDto) {
        if (requestDto.getSeat() != null && !requestDto.getSeat().trim().isEmpty()) {
            this.seat = requestDto.getSeat();
        }
        if (requestDto.getCode() != null && !requestDto.getCode().trim().isEmpty()) {
            this.code = requestDto.getCode();
        }
        if (requestDto.getName() != null && !requestDto.getName().trim().isEmpty()) {
            this.name = requestDto.getName();
        }
        if (requestDto.getPhoneTail() != null && !requestDto.getPhoneTail().trim().isEmpty()) {
            this.phoneTail = requestDto.getPhoneTail();
        }
        if (requestDto.getDiscountType() != null && !requestDto.getDiscountType().trim().isEmpty()) {
            this.discountType = requestDto.getDiscountType();
        }
        if (requestDto.getTicketType() != null && !requestDto.getTicketType().toString().trim().isEmpty()) {
            this.ticketType = TicketType.valueOf(requestDto.getTicketType().toString());
        }
        if (requestDto.getNote() != null && !requestDto.getNote().trim().isEmpty()) {
            this.note = requestDto.getNote();
        }
    }

    public void updateSchedule(Schedule schedule) {
        this.schedule = schedule;
    }

    public static Ticket of(Member member, Session session, TicketRequestDto requestDto) {
        String ticketLabel = requestDto.getTicketType();

        TicketType ticketType = TicketType.PURCHASE;
        if (ticketLabel.equals("양도")) {
            ticketType = TicketType.SEND;
        } else if (ticketLabel.equals("양수")) {
            ticketType = TicketType.ACCEPT;
        }

        return Ticket.builder()
                .seat(requestDto.getSeat())
                .code(requestDto.getCode())
                .name(requestDto.getName())
                .phoneTail(requestDto.getPhoneTail())
                .ticketType(ticketType)
                .discountType(requestDto.getDiscountType())
                .note(requestDto.getNote())
                .img(requestDto.getReceiptImg())
                .member(member)
                .session(session)
                .build();
    }
}
