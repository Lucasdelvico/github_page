SelfSoft — Central de Utilitários Integrados

Projeto Computacional 1

Aluno: Lucas Siqueira dos Santos Delvico | RA: 22607110

Repositório: github.com/Lucasdelvico/github_page


Sobre o Projeto

O SelfSoft é uma aplicação desktop desenvolvida em Python com interface gráfica (Tkinter) e persistência de dados (JSON). O objetivo do projeto é centralizar ferramentas úteis do dia a dia em um único programa modular orientado a objetos, eliminando a necessidade de manter dezenas de scripts isolados em pastas separadas e garantindo o registro histórico das operações realizadas.

Funcionalidades

Cronômetro: Medição precisa do tempo decorrido (time.perf_counter()), com início, pausa e salvamento automático no histórico.

Temporizador: Contagem regressiva em segundos com atualização fluida em tempo real na interface (sem travar a janela) e registro ao concluir.

Calculadora de IMC: Calcula o Índice de Massa Corporal a partir do peso (kg) e altura (m), exibindo a classificação (Abaixo do peso, Peso normal, Sobrepeso ou Obesidade).

Média de Notas: Calcula a média aritmética entre duas notas validadas no intervalo de 0 a 10.

Gerador de Senhas: Cria senhas aleatórias criptograficamente seguras (secrets) com tamanho configurável (de 4 a 64 caracteres), incluindo letras, números e símbolos, com botão para copiar para a área de transferência.

Bloco de Notas Rápido: Espaço para anotações rápidas com salvamento e carregamento automático em arquivo JSON dedicado (notas_selfsoft.json).

Histórico Persistente (JSON): Armazena data, hora, ferramenta utilizada e detalhes de cada ação executada em historico_selfsoft.json, permitindo consulta e limpeza a qualquer momento.

Tecnologias e Bibliotecas

O projeto utiliza exclusivamente Python 3 e módulos nativos da biblioteca padrão (sem dependências externas):

tkinter / ttk / scrolledtext / messagebox: Construção da interface gráfica com abas, painéis, campos de entrada e alertas.

json e os: Leitura, validação e persistência dos dados locais (historico_selfsoft.json e notas_selfsoft.json).

time e datetime: Contagem de tempo de alta precisão e registro de data/hora nas operações.

secrets e string: Geração segura de senhas aleatórias.

Arquitetura e Diagrama de Classes

O sistema foi estruturado seguindo os princípios da Programação Orientada a Objetos (POO), dividindo responsabilidades em classes coesas:

MenuApp: Gerencia a interface gráfica, a navegação entre abas e a comunicação entre o usuário e as ferramentas.

HistoricoRepository: Camada de persistência responsável por ler, salvar e limpar os registros em JSON (1..1 com MenuApp, armazenando 0..* registros).

Cronometro, Temporizador, CalculadoraIMC, MediaNotas, GeradorSenha e BlocoNotas: Classes especialistas que encapsulam a lógica de cada utilitário e registram suas ações no repositório.


Como Executar o Projeto

Certifique-se de ter o Python 3.8+ instalado em sua máquina.

Clone este repositório ou baixe os arquivos:

git clone https://github.com/Lucasdelvico/github_page.git
cd github_page


Execute o arquivo principal:

PC2_CÓDIGO.py


(Substitua PC2_CÓDIGO.py pelo nome do arquivo.py salvo no seu repositório).

Estrutura de Arquivos Gerados

PC2
 ┣ PC2_CÓDIGO.py               # Código-fonte principal da aplicação
 ┣ historico_selfsoft.json     # Gerado automaticamente para salvar o histórico
 ┣ notas_selfsoft.json         # Gerado automaticamente pelo Bloco de Notas
 ┗ README.md                   # Documentação do projeto


Licença

Projeto acadêmico desenvolvido para fins educacionais na disciplina de Programação Orientada a Objetos.