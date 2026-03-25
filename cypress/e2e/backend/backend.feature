Feature: Testes de API no ServeRest

  Scenario: Criar usuário com sucesso (POST /usuarios)
    When eu envio uma requisição POST para criar um usuário válido
    Then a API deve retornar status 201
    And a resposta deve conter um id de usuário

  Scenario: Listar usuários (GET /usuarios)
    When eu envio uma requisição GET para listar usuários
    Then a API deve retornar status 200
    And a lista de usuários não deve estar vazia

  Scenario: Criar produto com sucesso (POST /produtos)
    When eu envio uma requisição POST para criar um produto válido
    Then a API de produtos deve retornar status 201
    And a resposta de produto deve conter um id

  Scenario: Listar produtos (GET /produtos)
    When eu envio uma requisição GET para listar produtos
    Then a API de produtos deve retornar status 200
    And a lista de produtos não deve estar vazia

  Scenario: Login com credenciais válidas (POST /login)
    When eu envio uma requisição POST de login com credenciais válidas
    Then a API de login deve retornar status 200
    And a resposta deve conter um token