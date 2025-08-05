package com.ssafy.YMHN.domain.ticket.dto;

import com.ssafy.YMHN.domain.ticket.entity.TicketType;
import lombok.Getter;

@Getter
public class UpdateTicketRequestDto {
    private String seat;
    private String code;
    private String name;
    private String phoneTail;
    private String discountType;
    private TicketType ticketType;
    private String receiptImg;
    private String note;
}
