package com.ssafy.YMHN.domain.ticket.dto;

import com.ssafy.YMHN.domain.performance.dto.SessionResponseDto;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import com.ssafy.YMHN.domain.ticket.entity.TicketType;
import lombok.Builder;
import lombok.Getter;

@Builder
@Getter
public class TicketRegisterSuccessResponseDto {
    private Long ticketId;
    private String seat;
    private String name;
    private String phoneTail;
    private String discountType;
    private TicketType ticketType;
    private String receiptImg;
    private String note;
    private SessionResponseDto session;
    private String code;

    public static TicketRegisterSuccessResponseDto of(Ticket ticket) {
        return TicketRegisterSuccessResponseDto.builder()
                .ticketId(ticket.getId())
                .seat(ticket.getSeat())
                .name(ticket.getName())
                .phoneTail(ticket.getPhoneTail())
                .discountType(ticket.getDiscountType())
                .ticketType(ticket.getTicketType())
                .receiptImg(ticket.getImg())
                .note(ticket.getNote())
                .session(SessionResponseDto.of(ticket.getSession()))
                .code(ticket.getCode())
                .build();
    }
}