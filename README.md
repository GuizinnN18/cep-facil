# CEP Fácil

Desenvolvi este projeto para uma atividade prática da disciplina de Front-end. A ideia é simples: informar um CEP e consultar os dados do endereço sem precisar preencher tudo manualmente.

A consulta é feita pela API pública [ViaCEP](https://viacep.com.br/), que retorna informações como rua, bairro, cidade, estado e DDD. A página funciona tanto no computador quanto no celular.

## Acesse o projeto

[CEP Fácil no GitHub Pages](https://guizinnn18.github.io/cep-facil/)

## Tecnologias utilizadas

- HTML5
- CSS3 (Flexbox e Grid)
- JavaScript (ES6+)
- API ViaCEP
- Git e GitHub Pages

## Como funciona

Basta digitar um CEP de oito números e clicar em Consultar. O JavaScript envia uma requisição à API usando `fetch` e `async/await` e exibe os dados na própria página. Caso o CEP não exista ou ocorra algum problema de conexão, uma mensagem é exibida ao usuário. Durante a consulta, a página também informa que os dados estão sendo carregados.

## Como executar localmente

```bash
git clone https://github.com/GuizinnN18/cep-facil.git
cd cep-facil
python -m http.server 8000
```

Depois, abra `http://localhost:8000` no navegador. É necessário ter o Python instalado e acesso à internet para realizar as consultas.

## Organização dos arquivos

- `index.html`: estrutura da página.
- `style.css`: estilos e adaptação para diferentes tamanhos de tela.
- `app.js`: eventos, validação e exibição dos resultados.
- `api.js`: comunicação com a ViaCEP e tratamento de erros.

## Autor

Guilherme Queiroz Amante — Engenharia de Software.
