package br.com.elacred.caderninho;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * POST /api/mentora — só para quem está logada no Firebase.
 * O site manda o token de login no cabeçalho Authorization e o texto da pergunta no corpo.
 */
@RestController
@RequestMapping("/api")
public class MentoraController {

    private static final Logger log = LoggerFactory.getLogger(MentoraController.class);

    record Pergunta(@NotBlank @Size(max = 6000) String prompt) {}

    private final FirebaseAuth auth;
    private final MentoraService mentora;

    public MentoraController(FirebaseAuth auth, MentoraService mentora) {
        this.auth = auth;
        this.mentora = mentora;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "ok", "ia", MentoraService.ligada() ? "ligada" : "desligada");
    }

    @PostMapping("/mentora")
    public ResponseEntity<Map<String, String>> mentora(
            @RequestHeader(value = "Authorization", required = false) String authorization,
            @Valid @RequestBody Pergunta pergunta) {
        if (authorization == null || !authorization.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "login"));
        }
        try {
            auth.verifyIdToken(authorization.substring(7));
        } catch (FirebaseAuthException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "login"));
        }
        if (!MentoraService.ligada()) {
            // versão gratuita: o site responde com as dicas prontas
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(Map.of("error", "ia-desligada"));
        }
        try {
            return ResponseEntity.ok(Map.of("text", mentora.responder(pergunta.prompt())));
        } catch (RuntimeException e) {
            log.error("Falha ao chamar a IA", e);
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(Map.of("error", "ia"));
        }
    }
}
