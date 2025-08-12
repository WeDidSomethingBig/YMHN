package com.ssafy.YMHN.domain.schedule.dto;

import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TicketInfoDto {
    private String ticketId;
    private String seat;
    private String code;
    private String ticketName;
    private String phoneTail;
    private String ticketType;
    private String discountType;
    private String ticketNote;
    private String ticketImg;

    public static TicketInfoDto from(Ticket ticket, String ticketUrl) {
        return TicketInfoDto.builder()
                .ticketId(ticket.getId().toString())
                .seat(ticket.getSeat())
                .code(ticket.getCode())
                .ticketName(ticket.getName())
                .phoneTail(ticket.getPhoneTail())
                .ticketType(ticket.getTicketType().toString())
                .discountType(ticket.getDiscountType())
                .ticketNote(ticket.getNote())
                .ticketImg(ticketUrl)
                .build();
    }
} 