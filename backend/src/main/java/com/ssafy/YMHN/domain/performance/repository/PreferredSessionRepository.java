package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.PreferredSession;
import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface PreferredSessionRepository extends JpaRepository<PreferredSession,Long> {

    /**
     * (JOIN FETCH 버전 - N+1 문제 방지)
     * 특정 회원 ID와 티켓팅 상태에 해당하는 예매 예정 회차 목록을 조회
     * Session, Performance, Cast 엔티티를 JOIN FETCH하여 N+1 문제를 방지하고
     * 모든 관련 데이터를 한 번의 쿼리로 즉시 로드.
     */
    @Query(
            value = "SELECT ps FROM PreferredSession ps " +
            "JOIN FETCH ps.session s " +         // Session 엔티티 즉시 로드
            "JOIN FETCH s.performance p " +      // Performance 엔티티 즉시 로드
            "LEFT JOIN FETCH s.casts c " +       // Cast 엔티티 즉시 로드 (N+1 방지를 위해 LEFT JOIN FETCH)
            "WHERE ps.member.id = :memberId AND ps.ticketingState = :ticketingState " +
            "AND ps.isDeleted = false or ps.isDeleted is NULL " +
            "ORDER BY " +
            "CASE WHEN :sortByPerformanceName = true THEN p.name END ASC, " +
            "CASE WHEN :sortByDatetime = true THEN s.datetime END ASC, " +
            "CASE WHEN :sortByPerformanceName = false AND :sortByDatetime = false THEN s.datetime END ASC",

            // **COUNT 쿼리 수정:** JOIN FETCH가 없는 간단한 COUNT 쿼리
            countQuery = "SELECT COUNT(ps) FROM PreferredSession ps " +
                    "WHERE ps.member.id = :memberId AND ps.ticketingState = :ticketingState " +
                    "AND ps.isDeleted = false"
    )
    Page<PreferredSession> findByMemberIdAndTicketingState(
            @Param("memberId") Long memberId,
            @Param("ticketingState") TicketingState ticketingState,
            @Param("sortByDatetime") boolean sortByDatetime,
            @Param("sortByPerformanceName") boolean sortByPerformanceName,
            Pageable pageable
    );

    /**
     * 특정 회원과 세션에 대한 위시리스트 항목 조회 (중복 체크용)
     */
    Optional<PreferredSession> findByMemberIdAndSessionIdAndTicketingState(
            Long memberId, Long sessionId, TicketingState ticketingState);


    /**
     * 특정 회원과 세션에 대한 PreferredSession 조회
     */
    Optional<PreferredSession> findByMemberIdAndSessionId(Long memberId, Long sessionId);
}
