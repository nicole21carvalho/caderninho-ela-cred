package br.com.elacred.caderninho;

import com.google.auth.oauth2.AccessToken;
import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.FirebaseAuth;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Date;

/**
 * Só verifica o token de login do Firebase. Para isso basta o ID do projeto:
 * o token é conferido com as chaves públicas do Google, sem arquivo de credencial.
 * Assim o back-end roda em qualquer hospedagem gratuita (ex.: Render).
 */
@Configuration
public class FirebaseConfig {

    @Bean
    public FirebaseAuth firebaseAuth(@Value("${FIREBASE_PROJECT_ID:caderninho-ela-cred}") String projectId) {
        GoogleCredentials semChave = GoogleCredentials.create(
                new AccessToken("nao-usado", new Date(Long.MAX_VALUE)));
        FirebaseOptions options = FirebaseOptions.builder()
                .setCredentials(semChave)
                .setProjectId(projectId)
                .build();
        FirebaseApp app = FirebaseApp.getApps().isEmpty()
                ? FirebaseApp.initializeApp(options)
                : FirebaseApp.getInstance();
        return FirebaseAuth.getInstance(app);
    }
}
