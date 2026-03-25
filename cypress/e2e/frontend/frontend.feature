Feature: Testes de front-end no ServeRest

  Background:
    Given que eu acesso a página inicial do ServeRest

  Scenario: Login com credenciais inválidas
    When eu tento fazer login com email "invalido@teste.com" e senha "123456"
    Then devo ver uma mensagem de erro de login

  Scenario: Acessar a página de cadastro
    When eu clico no botão de cadastro
    Then devo ver o formulário de cadastro de usuário

  Scenario: Listar produtos na tela inicial
    When eu navego para a página de produtos
    Then devo ver uma lista de produtos cadastrados

  Scenario: Tentar cadastrar usuário com dados inválidos
    When eu tento cadastrar um usuário com nome "" email "teste@teste.com" e senha "123"
    Then devo ver uma mensagem de erro de validação

  Scenario: Ver detalhes de um produto
    When eu clico em um produto da lista
    Then devo ver os detalhes do produto selecionado