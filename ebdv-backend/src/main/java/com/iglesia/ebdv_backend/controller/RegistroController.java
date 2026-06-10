package com.iglesia.ebdv_backend.controller;

import com.iglesia.ebdv_backend.model.Nino;
import com.iglesia.ebdv_backend.model.Tutor;
import com.iglesia.ebdv_backend.servicio.RegistroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Permite que React (o cualquier origen) se conecte sin errores de CORS
public class RegistroController {

    @Autowired
    private RegistroService registroService;

    // 1. Ruta para registrar un tutor junto con sus niños
    // URL: POST http://localhost:8080/api/registrar
    @PostMapping("/registrar")
    public ResponseEntity<Tutor> registrar(@RequestBody Tutor tutor) {
        Tutor nuevoTutor = registroService.registrarTutorConNinos(tutor);
        return ResponseEntity.ok(nuevoTutor);
    }

    // 2. Ruta para listar a todos los niños inscritos (para la tabla de React)
    // URL: GET http://localhost:8080/api/ninos
    @GetMapping("/ninos")
    public ResponseEntity<List<Nino>> obtenerNinos() {
        return ResponseEntity.ok(registroService.obtenerTodosLosNinos());
    }

    // 3. Ruta para buscar niños por nombre (para el buscador en tiempo real)
    // URL: GET http://localhost:8080/api/ninos/buscar?nombre=Juan
    @GetMapping("/ninos/buscar")
    public ResponseEntity<List<Nino>> buscarPorNombre(@RequestParam String nombre) {
        return ResponseEntity.ok(registroService.buscarNinosPorNombre(nombre));
    }
}
