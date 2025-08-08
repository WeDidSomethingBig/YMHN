package com.ssafy.YMHN.domain.performance.dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketWishlistItemDto {
    // session_id
    private Long id;
    // performace_id
    private Long performanceId;
    // performance_name
    private String name;
    private String actorList;
    private String date;
}