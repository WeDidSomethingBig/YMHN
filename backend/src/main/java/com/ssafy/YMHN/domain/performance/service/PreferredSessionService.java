package com.ssafy.YMHN.domain.performance.service;

import com.ssafy.YMHN.domain.performance.dto.PreferredSessionRequestDto;
import com.ssafy.YMHN.domain.performance.dto.TicketWishlistItemDto;
import com.ssafy.YMHN.domain.performance.dto.TicketWishlistResponseDto;
import com.ssafy.YMHN.domain.performance.dto.WishlistRequestDto;
import com.ssafy.YMHN.domain.performance.entity.Cast;
import com.ssafy.YMHN.domain.performance.entity.PreferredSession;
import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import com.ssafy.YMHN.domain.performance.repository.PreferredSessionRepository;
import com.ssafy.YMHN.domain.performance.repository.PerformanceSessionRepository;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.member.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;


@Slf4j
@Service
@RequiredArgsConstructor
public class PreferredSessionService {
    private final PreferredSessionRepository preferredSessionRepository;
    private final PerformanceSessionRepository performanceSessionRepository;
    private final MemberRepository memberRepository;

    /* 예매 예정 티켓 목록 조회 */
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
                    // Session 엔티티에서 공연ID, 공연명과 날짜 가져오기
                    Long performanceId = preferredSession.getSession().getPerformance().getId();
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
                            .performanceId(performanceId)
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

    @Transactional
    public void addToWishlist(Long memberId, WishlistRequestDto requestDto) {
        // 1. Session 존재 여부 확인
        Session session = performanceSessionRepository.findById(requestDto.getSessionId())
                .orElseThrow(() -> new BaseException(ErrorCode.PERFORMANCE_NOT_FOUND_FOR_WISHLIST));

        // 2. Member 존재 여부 확인
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new BaseException(ErrorCode.INVALID_INPUT_VALUE));

        // 3. 이미 위시리스트에 등록되어 있는지 확인
        preferredSessionRepository.findByMemberIdAndSessionIdAndTicketingState(
                memberId, requestDto.getSessionId(), TicketingState.WISH)
                .ifPresent(existing -> {
                    throw new BaseException(ErrorCode.WISHLIST_ALREADY_EXISTS);
                });

        // 4. 위시리스트에 등록
        PreferredSession preferredSession = PreferredSession.builder()
                .member(member)
                .session(session)
                .ticketingState(TicketingState.WISH)
                .build();

        preferredSessionRepository.save(preferredSession);
    }

    @Transactional
    public void removeFromWishlist(Long memberId, WishlistRequestDto requestDto) {
        // 1. 위시리스트에서 해당 항목 찾기
        PreferredSession preferredSession = preferredSessionRepository
                .findByMemberIdAndSessionIdAndTicketingState(memberId, requestDto.getSessionId(), TicketingState.WISH)
                .orElseThrow(() -> new BaseException(ErrorCode.WISHLIST_NOT_FOUND));

        // 2. 실제 DB에서 삭제
        preferredSessionRepository.delete(preferredSession);
    }
}
