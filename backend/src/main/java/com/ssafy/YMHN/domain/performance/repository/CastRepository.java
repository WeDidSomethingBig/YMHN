package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.Cast;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CastRepository extends JpaRepository<Cast, Long> {
    
    @Query("SELECT c FROM Cast c WHERE c.session.performance.id = :performanceId AND c.isDeleted = false ORDER BY c.roleName, c.priority")
    List<Cast> findByPerformanceId(@Param("performanceId") Long performanceId);
    
    @Query("SELECT c FROM Cast c WHERE c.session.performance.id = :performanceId AND c.actor IN :actors AND c.isDeleted = false ORDER BY c.roleName, c.priority")
    List<Cast> findByPerformanceIdAndActors(@Param("performanceId") Long performanceId, @Param("actors") List<String> actors);
    
    @Query("SELECT c FROM Cast c WHERE c.session.performance.id = :performanceId AND c.roleName IN :characters AND c.isDeleted = false ORDER BY c.roleName, c.priority")
    List<Cast> findByPerformanceIdAndCharacters(@Param("performanceId") Long performanceId, @Param("characters") List<String> characters);
    
    @Query("SELECT c FROM Cast c WHERE c.session.performance.id = :performanceId AND c.roleName IN :characters AND c.actor IN :actors AND c.isDeleted = false ORDER BY c.roleName, c.priority")
    List<Cast> findByPerformanceIdAndCharactersAndActors(@Param("performanceId") Long performanceId, @Param("characters") List<String> characters, @Param("actors") List<String> actors);
    

} 