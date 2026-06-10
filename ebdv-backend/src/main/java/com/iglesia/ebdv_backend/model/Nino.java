package com.iglesia.ebdv_backend.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Table(name = "ninos")
@Data
public class Nino {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private String nombreCompleto;

    @Column
    private LocalDate fechaNacimiento;

    @Column
    private String grupo;

    @Column
    private String alegiasOAlimentos;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tutor_id", nullable =false)
    @JsonBackReference
    private Tutor tutor;

}
