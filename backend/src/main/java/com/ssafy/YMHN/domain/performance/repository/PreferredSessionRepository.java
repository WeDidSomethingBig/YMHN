package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.PreferredSession;
import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PreferredSessionRepository extends JpaRepository<PreferredSession,Long> {

    /**
     * (JOIN FETCH 버전 - N+1 문제 방지)
     * 특정 회원 ID와 티켓팅 상태에 해당하는 예매 예정 회차 목록을 조회
     * Session, Performance, Cast 엔티티를 JOIN FETCH하여 N+1 문제를 방지하고
     * 모든 관련 데이터를 한 번의 쿼리로 즉시 로드.
     */
    @Query("SELECT ps FROM PreferredSession ps " +
            "JOIN FETCH ps.session s " +         // Session 엔티티 즉시 로드
            "JOIN FETCH s.performance p " +      // Performance 엔티티 즉시 로드
            "LEFT JOIN FETCH s.casts c " +       // Cast 엔티티 즉시 로드 (N+1 방지를 위해 LEFT JOIN FETCH)
            "WHERE ps.member.id = :memberId AND ps.ticketingState = :ticketingState " +
            "AND ps.isDeleted = false or ps.isDeleted is NULL " +
            "ORDER BY " +
            "CASE WHEN :sortByPerformanceName = true THEN p.name END ASC, " +
            "CASE WHEN :sortByDatetime = true THEN s.datetime END ASC, " +
            "CASE WHEN :sortByPerformanceName = false AND :sortByDatetime = false THEN s.datetime END ASC"
    )
    Page<PreferredSession> findByMemberIdAndTicketingState(
            @Param("memberId") Long memberId,
            @Param("ticketingState") TicketingState ticketingState,
            @Param("sortByDatetime") boolean sortByDatetime,
            @Param("sortByPerformanceName") boolean sortByPerformanceName,
            Pageable pageable
    );

    /**
     * (일반 JOIN 버전) - Fetch 버전과 비교해보기 위해 추가
     * 특정 회원 ID와 티켓팅 상태에 해당하는 예매 예정 회차 목록을 조회
     * Session, Performance, Cast 엔티티를 일반 JOIN으로만 연결하므로,
     * 서비스 계층에서 연관된 엔티티(특히 Cast 컬렉션)에 접근 시 N+1 문제가 발생
    @Query("SELECT ps FROM PreferredSession ps " +
            "JOIN ps.session s " +         // Session 엔티티 일반 JOIN (LAZY 로딩)
            "JOIN s.performance p " +      // Performance 엔티티 일반 JOIN (LAZY 로딩)
            "LEFT JOIN s.casts c " +       // Cast 엔티티 일반 JOIN (LAZY 로딩, Cast 컬렉션 접근 시 N+1 발생 예상)
            "WHERE ps.member.id = :memberId AND ps.ticketingState = :ticketingState " +
            "AND ps.isDeleted = false " +
            "ORDER BY " +
            "CASE WHEN :sortByPerformanceName = true THEN p.name END ASC, " +
            "CASE WHEN :sortByDatetime = true THEN s.datetime END ASC, " +
            "CASE WHEN :sortByPerformanceName = false AND :sortByDatetime = false THEN s.datetime END ASC"
    )
    Page<PreferredSession> findByMemberIdAndTicketingStateWithoutFetch(
            @Param("memberId") Long memberId,
            @Param("ticketingState") TicketingState ticketingState,
            @Param("sortByDatetime") boolean sortByDatetime,
            @Param("sortByPerformanceName") boolean sortByPerformanceName,
            Pageable pageable
    );
    */
}
