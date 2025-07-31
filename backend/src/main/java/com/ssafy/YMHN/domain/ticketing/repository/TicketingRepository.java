package com.ssafy.YMHN.domain.ticketing.repository;

import com.ssafy.YMHN.domain.performance.entity.Round;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TicketingRepository extends JpaRepository<Round, Long> {
    
    // 날짜별 검색: 해당 날짜에 티켓팅이 있는 Round들 조회
    @Query("SELECT r FROM Round r WHERE DATE(r.ticketingDatetime) = DATE(:date) AND r.isDeleted = false")
    List<Round> findByTicketingDate(@Param("date") LocalDateTime date);
    
    // 제목별 검색: 해당 제목을 포함하는 공연들의 가장 최근 Round 조회
    @Query("SELECT r FROM Round r " +
           "JOIN r.performance p " +
           "WHERE p.name LIKE %:name% AND r.isDeleted = false " +
           "AND r.roundNum = (SELECT MAX(r2.roundNum) FROM Round r2 " +
           "WHERE r2.performance.id = p.id AND r2.isDeleted = false)")
    List<Round> findByPerformanceNameContaining(@Param("name") String name);
    
    // Round 상세 조회: Round와 연관된 Performance, Sessions 조회
    @Query("SELECT r FROM Round r " +
           "LEFT JOIN FETCH r.performance p " +
           "LEFT JOIN FETCH p.infoImg " +
           "WHERE r.id = :roundId AND r.isDeleted = false")
    Round findByIdWithPerformanceAndInfoImages(@Param("roundId") Long roundId);
} 