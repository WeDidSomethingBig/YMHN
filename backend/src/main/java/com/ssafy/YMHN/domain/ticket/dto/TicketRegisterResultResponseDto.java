package com.ssafy.YMHN.domain.ticket.dto;

import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import lombok.Getter;

import java.util.ArrayList;
import java.util.List;

@Getter
public class TicketRegisterResultResponseDto {
    private int successCount;
    private int failureCount;
    private final List<TicketRegisterSuccessResponseDto> successTicketList;
    private final List<TicketRegisterFailureResponseDto> failureTicketList;

    public TicketRegisterResultResponseDto() {
        successCount = 0;
        failureCount = 0;
        successTicketList = new ArrayList<>();
        failureTicketList = new ArrayList<>();
    }

    public void addSuccessTicket(Ticket ticket, String imageKey, String posterUrl, String ticketUrl) {
        successTicketList.add(TicketRegisterSuccessResponseDto.of(ticket, imageKey, posterUrl, ticketUrl));
        successCount++;
    }

    public void addFailureTicket(String fileName, String reason) {
        failureTicketList.add(new TicketRegisterFailureResponseDto(fileName, reason));
        failureCount++;
    }
}
