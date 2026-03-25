const { When, Then } = require("@badeball/cypress-cucumber-preprocessor");

let resposta;

When("eu envio uma requisição POST para criar um usuário válido", () => {
    const usuario = {
        nome: "Usuario Teste Cypress",
        email: `cypress_${Date.now()}@teste.com`,
        password: "123456",
        administrador: "true",
    };

    cy.request("POST", "https://serverest.dev/usuarios", usuario).then((res) => {
        resposta = res;
    });
});

Then("a API deve retornar status 201", () => {
    expect(resposta.status).to.eq(201);
});

Then("a resposta deve conter um id de usuário", () => {
    expect(resposta.body).to.have.property("_id");
});

When("eu envio uma requisição GET para listar usuários", () => {
    cy.request("GET", "https://serverest.dev/usuarios").then((res) => {
        resposta = res;
    });
});

Then("a API deve retornar status 200", () => {
    expect(resposta.status).to.eq(200);
});

Then("a lista de usuários não deve estar vazia", () => {
    expect(resposta.body.quantidade).to.be.greaterThan(0);
});

When("eu envio uma requisição POST para criar um produto válido", () => {
    const produto = {
        nome: `Produto Cypress ${Date.now()}`,
        preco: 100,
        descricao: "Produto de teste",
        quantidade: 10,
    };

    cy.request("POST", "https://serverest.dev/produtos", produto).then((res) => {
        resposta = res;
    });
});

Then("a API de produtos deve retornar status 201", () => {
    expect(resposta.status).to.eq(201);
});

Then("a resposta de produto deve conter um id", () => {
    expect(resposta.body).to.have.property("_id");
});

When("eu envio uma requisição GET para listar produtos", () => {
    cy.request("GET", "https://serverest.dev/produtos").then((res) => {
        resposta = res;
    });
});

Then("a API de produtos deve retornar status 200", () => {
    expect(resposta.status).to.eq(200);
});

Then("a lista de produtos não deve estar vazia", () => {
    expect(resposta.body.quantidade).to.be.greaterThan(0);
});

When(
    "eu envio uma requisição POST de login com credenciais válidas",
    () => {
        const login = {
            email: "fulano@qa.com", // ajuste para um usuário válido do ambiente
            password: "teste",
        };

        cy.request("POST", "https://serverest.dev/login", login).then((res) => {
            resposta = res;
        });
    }
);

Then("a API de login deve retornar status 200", () => {
    expect(resposta.status).to.eq(200);
});

Then("a resposta deve conter um token", () => {
    expect(resposta.body).to.have.property("authorization");
});