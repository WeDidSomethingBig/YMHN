package com.ssafy.YMHN.domain.ticketing.repository;

import com.ssafy.YMHN.domain.performance.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    
    // 특정 Round에 속한 Session들 조회
    @Query("SELECT s FROM Session s WHERE s.round.id = :roundId AND s.isDeleted = false ORDER BY s.datetime")
    List<Session> findByRoundId(@Param("roundId") Long roundId);
} 