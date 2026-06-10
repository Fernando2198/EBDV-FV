package com.iglesia.ebdv_backend.repository;

import com.iglesia.ebdv_backend.model.Nino;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NinoRepository extends JpaRepository<Nino, Long> {

    List<Nino> findByNombreCompletoContainingIgnoreCase(String nombre);
}
