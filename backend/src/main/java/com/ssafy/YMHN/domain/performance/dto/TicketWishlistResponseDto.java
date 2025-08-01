package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketWishlistResponseDto {
    private List<TicketWishlistItemDto> ticketWishlist;
    private int nextPage;
    private int size;
}