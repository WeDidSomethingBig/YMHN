package com.ssafy.YMHN.domain.ticket.dto;

import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class TicketResponseDto {
    private Long ticketId;
    private String genre;
    private String performanceName;
    private String seat;
    private String code;
    private String bookerName;
    private String phoneTail;
    private String ticketType;
    private String poster;
    private LocalDateTime datetime;

    public static TicketResponseDto of(Ticket ticket) {
        Performance performance = ticket.getSession().getPerformance();

        return TicketResponseDto.builder()
                .ticketId(ticket.getId())
                .genre(performance.getGenre())
                .performanceName(performance.getName())
                .seat(ticket.getSeat())
                .code(ticket.getCode())
                .bookerName(ticket.getName())
                .phoneTail(ticket.getPhoneTail())
                .ticketType(ticket.getTicketType().getLabel())
                .poster(performance.getPoster())
                .datetime(ticket.getSession().getDatetime())
                .build();
    }
}
