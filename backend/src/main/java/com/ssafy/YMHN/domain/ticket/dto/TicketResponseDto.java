package com.ssafy.YMHN.domain.ticket.dto;

import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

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
    private String datetime;

    public static TicketResponseDto of(Ticket ticket) {
        Performance performance = ticket.getSession().getPerformance();
        LocalDateTime sessionDateTime = ticket.getSession().getDatetime();
        
        // 한국어 날짜 형식으로 포맷팅
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy년 M월 d일 (E) HH:mm", Locale.KOREAN);
        String formattedDateTime = sessionDateTime.format(formatter);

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
                .datetime(formattedDateTime)
                .build();
    }
}
