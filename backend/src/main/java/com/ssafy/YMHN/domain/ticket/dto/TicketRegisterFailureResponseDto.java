package com.ssafy.YMHN.domain.ticket.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class TicketRegisterFailureResponseDto {
    private String fileName;
    private String reason;
}
