package com.ssafy.YMHN.domain.ticket.dto;

import com.ssafy.YMHN.domain.performance.dto.SessionResponseDto;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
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
    private String ticketType;
    private String receiptImg;
    private String imageKey;
    private String note;
    private SessionResponseDto session;
    private String code;

    public static TicketRegisterSuccessResponseDto of(Ticket ticket, String imageKey, String posterUrl, String ticketUrl) {
        return TicketRegisterSuccessResponseDto.builder()
                .ticketId(ticket.getId())
                .seat(ticket.getSeat())
                .name(ticket.getName())
                .phoneTail(ticket.getPhoneTail())
                .discountType(ticket.getDiscountType())
                .ticketType(ticket.getTicketType().getLabel())
                .imageKey(imageKey)
                .receiptImg(ticketUrl)
                .note(ticket.getNote())
                .session(SessionResponseDto.of(ticket.getSession(), posterUrl))
                .code(ticket.getCode())
                .build();
    }
}