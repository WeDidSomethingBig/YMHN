package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.performance.entity.PerformanceState;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PerformanceRepository extends JpaRepository<Performance, Long> {
    
    @Query("SELECT p FROM Performance p WHERE (p.isDeleted = false OR p.isDeleted is null) " +
           "AND (:genre IS NULL OR p.genre = :genre) " +
           "AND (:states IS NULL OR p.state IN :states)")
    Page<Performance> findPerformancesByConditions(
            @Param("genre") String genre,
            @Param("states") List<PerformanceState> states,
            Pageable pageable);
    
    @Query("SELECT p FROM Performance p WHERE (p.isDeleted = false OR p.isDeleted is null) " +
           "AND p.name LIKE %:name% " +
           "AND (:states IS NULL OR p.state IN :states) " +
           "ORDER BY p.performanceRank ASC")
    List<Performance> findPerformancesByName(
            @Param("name") String name,
            @Param("states") List<PerformanceState> states);
    
    @Query("SELECT p FROM Performance p WHERE p.id = :id AND (p.isDeleted = false OR p.isDeleted is null)")
    Optional<Performance> findByIdAndNotDeleted(@Param("id") Long id);
} 