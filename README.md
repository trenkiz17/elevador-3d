# Simulador de elevador de quatro andares

[Abrir simulador no navegador](https://trenkiz17.github.io/felipe-barbosa/)

Painel em HTML, CSS e JavaScript para estudar filas de chamadas, sensores simulados e atualização de estado. Funciona inteiramente no navegador, sem conexão com uma placa ESP32 ou um motor.

## Experimente

Abra [index.html](index.html) no navegador após baixar o projeto. A cabine começa no 3º andar.

1. Pressione **1** e depois **4**. A cabine desce e a próxima chamada aparece no painel.
2. Pressione **4** outra vez. Chamadas repetidas não entram na fila.
3. Durante o movimento, selecione **OFF**. A animação congela e a fila é limpa.
4. Selecione **ON**. A cabine volta ao último andar confirmado e aceita novas chamadas.

**Limpar fila** remove apenas as chamadas pendentes e mantém a viagem em curso.

Os botões na tela também funcionam por toque. O painel anuncia a fila para leitores de tela.

## Organização

[script.js](script.js) separa a entrada de chamadas, o processamento da fila e a atualização visual. Um contador de sessão invalida movimentos pendentes quando a simulação é desligada. [style.css](style.css) desenha a cabine e os indicadores.

Execute `node simulador.test.cjs` para verificar a fila, o cancelamento e a chegada com um relógio simulado.

## Demonstração guiada

Selecione 1×, 2× ou 4× e pressione **Testar rota**. A cabine atende 1, 4, 2 e 3 em sequência, pulando o andar de partida quando necessário. A barra avança a cada andar confirmado. As portas animadas mostram a parada. O painel mantém as cinco viagens mais recentes na memória da sessão.

**Reiniciar simulação** cancela a sequência, limpa o histórico e retorna ao 3º andar. O controle de velocidade fica bloqueado durante o percurso. Para conferir a lógica, rode `node simulador.test.cjs`.
