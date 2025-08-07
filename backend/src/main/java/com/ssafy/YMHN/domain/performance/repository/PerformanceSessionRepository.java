package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface PerformanceSessionRepository extends JpaRepository<Session, Long> {

    @Query("SELECT s FROM Session s WHERE s.round.id = :roundId AND s.isDeleted = false ORDER BY s.datetime")
    List<Session> findByRoundId(@Param("roundId") Long roundId);

    Optional<Session> findFirstByPerformance_NameContainingAndDatetime(String name, LocalDateTime datetime);


    @Query("SELECT s FROM Session s WHERE s.performance.id = :performanceId AND s.isDeleted = false ORDER BY s.datetime")
    List<Session> findByPerformanceId(@Param("performanceId") Long performanceId);

}
