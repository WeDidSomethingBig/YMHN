package com.ssafy.YMHN.domain.ticket.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.time.LocalDateTime;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class TicketOCRResponseDto {
    private String title;
    private String seat;
    private String code;
    private String name;
    private LocalDateTime datetime;
    @JsonProperty("discount_type")
    private String discountType;
    @JsonProperty("phone_tail")
    private String phoneTail;
}
