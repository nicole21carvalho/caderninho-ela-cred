package br.com.elacred.caderninho;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.beta.AnthropicBeta;
import com.anthropic.models.beta.messages.BetaMessage;
import com.anthropic.models.beta.messages.BetaOutputConfig;
import com.anthropic.models.beta.messages.MessageCreateParams;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

/** Chama o Claude para responder a pergunta da empreendedora. A chave vem da variável ANTHROPIC_API_KEY. */
@Service
public class MentoraService {

    static final String MODEL = "claude-opus-5-5";

    private final AnthropicClient client = AnthropicOkHttpClient.fromEnv();

    public String responder(String prompt) {
        MessageCreateParams params = MessageCreateParams.builder()
                .model(MODEL)
                .maxTokens(2048L)
                .outputConfig(BetaOutputConfig.builder().effort(BetaOutputConfig.Effort.LOW).build())
                .fallbacksDefault()
                .addBeta(AnthropicBeta.SERVER_SIDE_FALLBACK_2026_07_01)
                .addUserMessage(prompt)
                .build();

        BetaMessage resposta = client.beta().messages().create(params);
        if (resposta.stopReason().map(r -> r.asString().equals("refusal")).orElse(false)) {
            return "";
        }
        return resposta.content().stream()
                .flatMap(block -> block.text().stream())
                .map(t -> t.text())
                .collect(Collectors.joining())
                .trim();
    }
}
