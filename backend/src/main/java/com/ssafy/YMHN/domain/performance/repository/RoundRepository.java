package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.Round;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoundRepository extends JpaRepository<Round, Long> {
    
    @Query("SELECT r FROM Round r WHERE r.performance.id = :performanceId AND r.isDeleted = false ORDER BY r.roundNum ASC")
    List<Round> findByPerformanceId(@Param("performanceId") Long performanceId);
} 