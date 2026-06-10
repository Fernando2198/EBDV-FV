package com.iglesia.ebdv_backend.servicio;

import com.iglesia.ebdv_backend.model.Nino;
import com.iglesia.ebdv_backend.model.Tutor;
import com.iglesia.ebdv_backend.repository.NinoRepository;
import com.iglesia.ebdv_backend.repository.TutorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;
import java.util.List;

@Service
public class RegistroService {

    @Autowired
    private TutorRepository tutorRepository;

    @Autowired
    private NinoRepository ninoRepository;

    @Transactional
    public Tutor registrarTutorConNinos(Tutor tutor){
        if (tutor.getNinos() != null){
            for (Nino nino: tutor.getNinos()) {
                nino.setTutor(tutor);
            }
        }
        return tutorRepository.save(tutor);
    }

    public List<Nino> obtenerTodosLosNinos() {
        return ninoRepository.findAll();
    }

    public List<Nino> buscarNinosPorNombre(String nombre) {
        return ninoRepository.findByNombreCompletoContainingIgnoreCase(nombre);
    }
}
