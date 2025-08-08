package com.ssafy.YMHN.domain.ticket.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@AllArgsConstructor
@NoArgsConstructor
public class TicketRequestDto {
    private String seat;
    private String code;
    private String name;
    private String phoneTail;
    private String discountType;
    private String ticketType;
    private String receiptImg;
    private String note;
    private Long sessionId;

}
