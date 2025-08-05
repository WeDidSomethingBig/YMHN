package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.PreferredPerformance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PreferredPerformanceRepository extends JpaRepository<PreferredPerformance, Long> {
    
    /**
     * 특정 회원이 특정 공연을 선호하는지 확인
     */
    Optional<PreferredPerformance> findByMemberIdAndPerformanceId(Long memberId, Long performanceId);
    
    /**
     * 특정 회원이 특정 공연을 선호하는지 존재 여부만 확인
     */
    boolean existsByMemberIdAndPerformanceId(Long memberId, Long performanceId);


    List<PreferredPerformance> findAllByMemberId(Long memberId);
} 