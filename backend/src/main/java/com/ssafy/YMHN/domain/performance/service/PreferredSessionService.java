package com.ssafy.YMHN.domain.performance.service;

import com.ssafy.YMHN.domain.performance.dto.PreferredSessionRequestDto;
import com.ssafy.YMHN.domain.performance.dto.TicketWishlistItemDto;
import com.ssafy.YMHN.domain.performance.dto.TicketWishlistResponseDto;
import com.ssafy.YMHN.domain.performance.entity.Cast;
import com.ssafy.YMHN.domain.performance.entity.PreferredSession;
import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import com.ssafy.YMHN.domain.performance.repository.PreferredSessionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;


@Slf4j
@Service
@RequiredArgsConstructor
public class PreferredSessionService {
    private final PreferredSessionRepository preferredSessionRepository;

    public TicketWishlistResponseDto getPreferredSession(Long memberId, PreferredSessionRequestDto requestDto) {
        Pageable pageable = PageRequest.of(requestDto.getPage(), requestDto.getSize());

        boolean sortByDateTime = false;
        boolean sortByPerformanceName = false;

        String sortParam = requestDto.getSort();
        if("name".equals(sortParam)){
            sortByPerformanceName = true;
        }
        else {
            sortByDateTime = true;
        }

        Page<PreferredSession> preferredSessionsPage = preferredSessionRepository
                .findByMemberIdAndTicketingState(memberId, TicketingState.WISH, sortByDateTime, sortByPerformanceName, pageable);

//        if (preferredSessionsPage.isEmpty()) 의 경우 빈배열 반환

        List<TicketWishlistItemDto> ticketWishlist = preferredSessionsPage.getContent().stream()
                .map(preferredSession -> {
                    // Session 엔티티에서 공연명과 날짜 가져오기
                    String performanceName = preferredSession.getSession().getPerformance().getName(); // Session 엔티티의 getPerformanceName() 사용
                    LocalDateTime sessionDatetime = preferredSession.getSession().getDatetime();

                    // 배우 이름 목록을 쉼표로 구분된 문자열로 변환
                    String actorList = preferredSession.getSession().getCasts().stream()
                            .map(Cast::getActor)
                            .collect(Collectors.joining(", "));

                    // 날짜 및 시간 포맷팅: "YYYY년 M월 D일 (요일) HH:MM"
                    DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy년 M월 d일 (E) HH:mm");
                    String formattedDate = sessionDatetime.format(dateFormatter);

                    return TicketWishlistItemDto.builder()
                            .id(preferredSession.getSession().getId())
                            .name(performanceName)
                            .actorList(actorList)
                            .date(formattedDate)
                            .build();
                })
                .collect(Collectors.toList());

        // 응답 DTO 반환
        int nextPage = -1; // 기본값 -1
        if (preferredSessionsPage.hasNext()) {
            nextPage = preferredSessionsPage.getNumber() + 1;
        }

        return TicketWishlistResponseDto.builder()
                .nextPage(nextPage)
                .size(requestDto.getSize())
                .ticketWishlist(ticketWishlist)
                .build();
    }
}
