# CEP Fácil

Aplicação acadêmica responsiva de consulta de endereços pela API pública ViaCEP.

## Executar localmente
Execute `python -m http.server 8000` na raiz e acesse http://localhost:8000.

## Tecnologias
HTML5 semântico, CSS Grid/Flexbox, JavaScript ES6+ com módulos, fetch e async/await. Inclui validação, carregamento, tratamento de erros e acessibilidade por teclado.

## Testes manuais
- 01001-000: endereço encontrado.
- 00000-000: CEP inexistente.
- 123: validação de tamanho.
- Internet desconectada: erro de conexão.

## Deploy
Em Settings > Pages, selecione Deploy from a branch, main, /(root), Save.
