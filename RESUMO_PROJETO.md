# L7 Barbearia — resumo do projeto

Resumo para continuidade das alterações do site.

## Endereços

- Site publicado: https://dilnatanovaes14-bit.github.io/l7-site/
- Repositório: https://github.com/dilnatanovaes14-bit/l7-site
- Branch publicada: `main` (GitHub Pages, pasta raiz)
- Pasta local: `D:\LEO L7 BARBEARIA\L7_SITE`

## Arquivos principais

- `index.html`: página inicial, serviços e preços.
- `agendamento.html` e `agendamento.js`: escolha de agendamento ou cobrança mensal.
- `config.js`: horários, fuso, WhatsApp e URLs de cobrança.
- `estilo.css`: estilos do site; os painéis atrás das frases da abertura foram removidos.
- `brief.json`: referência interna dos valores originais de segunda a quarta. Está excluído do repositório público pelo `.gitignore`.

## Valores de referência de segunda a quarta

Esses são os valores anteriores ao aumento de R$ 2, guardados para consulta futura.

| Serviço | Referência |
|---|---:|
| Corte simples | R$ 17 |
| Corte degradê | R$ 22 |
| Corte infantil | R$ 22 |
| Corte navalhado ou tesoura | R$ 23 |
| Pezinho | R$ 7 |
| Sobrancelha | R$ 5 |
| Pigmentação americana | R$ 5 |
| Pigmentação total | R$ 8 |
| Pigmentação barba | R$ 4 |
| Barba simples | R$ 12 |
| Barba premium | R$ 15 |
| Barba raspada | R$ 10 |
| Cavanhaque | R$ 8 |
| Bigode | R$ 2 |
| Limpeza de pele | R$ 10 |

| Combo | Referência |
|---|---:|
| Corte + barba | R$ 33 |
| Corte + cavanhaque | R$ 28 |
| Corte + barba raspada | R$ 28 |
| Corte + barba premium | R$ 35 |
| Corte + sobrancelha | R$ 25 |
| Corte + pigmentação | R$ 30 |
| Corte + pigmentação no pezinho | R$ 25 |
| Corte + bigode | R$ 23 |
| Corte + barba + sobrancelha | R$ 35 |
| Corte pigmentado + barba | R$ 38 |
| Corte + barba pigmentada | R$ 42 |

## Preços atuais no site

Cada valor abaixo já inclui o aumento de R$ 2 solicitado para ambas as faixas de dias. Os valores de quinta a domingo consideram também os ajustes específicos informados para corte simples, pezinho, barba raspada e limpeza de pele antes do último aumento.

| Serviço | Seg. a qua. | Qui. a dom. |
|---|---:|---:|
| Corte simples | R$ 19 | R$ 22 |
| Corte degradê | R$ 24 | R$ 26 |
| Corte infantil | R$ 24 | R$ 26 |
| Corte navalhado ou tesoura | R$ 25 | R$ 27 |
| Pezinho | R$ 9 | R$ 12 |
| Sobrancelha | R$ 7 | R$ 9 |
| Pigmentação americana | R$ 7 | R$ 9 |
| Pigmentação total | R$ 10 | R$ 12 |
| Pigmentação barba | R$ 6 | R$ 8 |
| Barba simples | R$ 14 | R$ 16 |
| Barba premium | R$ 17 | R$ 19 |
| Barba raspada | R$ 12 | R$ 15 |
| Cavanhaque | R$ 10 | R$ 12 |
| Bigode | R$ 4 | R$ 6 |
| Limpeza de pele | R$ 12 | R$ 17 |

| Combo | Seg. a qua. | Qui. a dom. |
|---|---:|---:|
| Corte + barba | R$ 35 | R$ 37 |
| Corte + cavanhaque | R$ 30 | R$ 32 |
| Corte + barba raspada | R$ 30 | R$ 32 |
| Corte + barba premium | R$ 37 | R$ 39 |
| Corte + sobrancelha | R$ 27 | R$ 29 |
| Corte + pigmentação | R$ 32 | R$ 34 |
| Corte + pigmentação no pezinho | R$ 27 | R$ 29 |
| Corte + bigode | R$ 25 | R$ 27 |
| Corte + barba + sobrancelha | R$ 37 | R$ 39 |
| Corte pigmentado + barba | R$ 40 | R$ 42 |
| Corte + barba pigmentada | R$ 44 | R$ 46 |

## Cobrança mensal e WhatsApp

- Corte simples: https://mpago.la/1231GzJ
- Corte degradê: https://mpago.la/2LHSuCE
- Os demais links de cobrança ficam vazios em `SITE.agendamento.assinaturaUrls` até serem enviados.
- WhatsApp da barbearia: `557182728379`.
- O link abre o WhatsApp com a mensagem de agendamento preenchida; o cliente precisa tocar em **Enviar**.

## Agenda

- Fuso horário: `America/Sao_Paulo` (horário de Brasília).
- Intervalo entre horários: 30 minutos.
- Domingo: 08:30–12:30.
- Segunda: 09:00–18:00.
- Terça, quarta e quinta: 09:00–19:30.
- Sexta e sábado: 08:30–20:00.
- A página lista horários de início em intervalos de 30 minutos, antes do fim do expediente, e datas pelos próximos 45 dias.
- A disponibilidade e o limite semanal são guardados apenas no navegador do cliente. A agenda ainda não sincroniza reservas entre aparelhos; isso requer armazenamento online/backend.
- O horário só é confirmado pela barbearia depois de responder no WhatsApp.

## Próximas informações pendentes

- Enviar os links do Mercado Pago para os demais serviços e combos.
- Para sincronizar reservas e garantir o limite semanal entre dispositivos, conectar um backend ou plataforma de agendamento.
